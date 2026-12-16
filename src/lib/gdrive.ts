import { getConfig } from "./config";
import { db } from "./db";

export async function getDriveAccessToken(): Promise<string | null> {
  const cfg = await getConfig();
  const clientId = (cfg.google_client_id || "").trim();
  const clientSecret = (cfg.google_client_secret || "").trim();
  const refreshToken = (cfg.gdrive_refresh_token || "").trim();
  if (!clientId || !clientSecret || !refreshToken) return null;

  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: clientId,
      client_secret: clientSecret,
      refresh_token: refreshToken,
      grant_type: "refresh_token",
    }).toString(),
    cache: "no-store",
  });
  const d = await res.json().catch(() => null);
  return d?.access_token ? String(d.access_token) : null;
}

export async function getDriveStorageInfo() {
  const cfg = await getConfig();
  if (!cfg.gdrive_refresh_token) return { connected: false as const };
  const token = await getDriveAccessToken();
  if (!token) return { connected: false as const, error: "Token expired — reconnect Google Drive." };

  const res = await fetch(
    "https://www.googleapis.com/drive/v3/about?fields=user(emailAddress,displayName),storageQuota(limit,usage,usageInDrive,usageInDriveTrash)",
    { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }
  );
  if (!res.ok) return { connected: false as const, error: "Failed to read Drive quota." };
  const d = await res.json();
  const limit = Number(d?.storageQuota?.limit || 0);
  const usage = Number(d?.storageQuota?.usage || 0);
  return {
    connected: true as const,
    email: String(d?.user?.emailAddress || cfg.gdrive_email || ""),
    limit,
    usage,
    free: Math.max(0, limit - usage),
  };
}

async function findFolder(token: string, name: string, parentId?: string): Promise<string | null> {
  const safe = name.replace(/'/g, "\\'");
  const q = parentId
    ? `mimeType='application/vnd.google-apps.folder' and name='${safe}' and '${parentId}' in parents and trashed=false`
    : `mimeType='application/vnd.google-apps.folder' and name='${safe}' and 'root' in parents and trashed=false`;
  const res = await fetch(
    `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name)&pageSize=5`,
    { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }
  );
  const d = await res.json().catch(() => null);
  return d?.files?.[0]?.id ? String(d.files[0].id) : null;
}

async function ensureFolder(token: string, name: string, parentId?: string): Promise<string> {
  const existing = await findFolder(token, name, parentId);
  if (existing) return existing;
  const res = await fetch("https://www.googleapis.com/drive/v3/files?fields=id", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      name,
      mimeType: "application/vnd.google-apps.folder",
      ...(parentId ? { parents: [parentId] } : {}),
    }),
  });
  const d = await res.json();
  if (!res.ok || !d?.id) throw new Error(d?.error?.message || "Failed to create Drive folder.");
  return String(d.id);
}

export async function ensureProductFolder(token: string, productName?: string): Promise<string> {
  const rootId = await ensureFolder(token, "SK_MODZ_FILES");
  if (!productName?.trim()) return rootId;
  const cleanName = productName.trim().replace(/[\\/:*?"<>|]+/g, " ").slice(0, 80);
  return ensureFolder(token, cleanName || "General", rootId);
}

export async function uploadToDrive(file: File, productName?: string) {
  const token = await getDriveAccessToken();
  if (!token) throw new Error("Google Drive is not connected.");

  const folderId = await ensureProductFolder(token, productName);
  const meta = JSON.stringify({ name: file.name, parents: [folderId] });
  const boundary = `skmodz_${Date.now()}_${Math.random().toString(16).slice(2)}`;
  const buf = Buffer.from(await file.arrayBuffer());
  const head = Buffer.from(
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${boundary}\r\nContent-Type: ${file.type || "application/octet-stream"}\r\n\r\n`
  );
  const tail = Buffer.from(`\r\n--${boundary}--`);
  const body = Buffer.concat([head, buf, tail]);

  const res = await fetch(
    "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,size",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": `multipart/related; boundary=${boundary}`,
        "Content-Length": String(body.length),
      },
      body,
    }
  );
  const d = await res.json().catch(() => null);
  if (!res.ok || !d?.id) throw new Error(d?.error?.message || "Google Drive upload failed.");

  return {
    id: String(d.id),
    name: String(d.name || file.name),
    size: Number(d.size || file.size),
    url: `/api/gdrive/download/${d.id}?name=${encodeURIComponent(String(d.name || file.name))}`,
  };
}

export async function listDriveFiles(productName?: string) {
  const token = await getDriveAccessToken();
  if (!token) return [];
  const rootId = await findFolder(token, "SK_MODZ_FILES");
  if (!rootId) return [];

  const foldersRes = await fetch(
    `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(`'${rootId}' in parents and mimeType='application/vnd.google-apps.folder' and trashed=false`)}&fields=files(id,name)&pageSize=100`,
    { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }
  );
  const foldersData = await foldersRes.json().catch(() => null);
  const folders: Array<{ id: string; name: string }> = foldersData?.files || [];

  const targetFolders = productName
    ? folders.filter((f) => f.name.toLowerCase() === productName.trim().replace(/[\\/:*?"<>|]+/g, " ").toLowerCase())
    : [{ id: rootId, name: "General" }, ...folders];

  const out: Array<{ id: string; name: string; size: number; url: string; folderName: string; mtime: number }> = [];
  for (const fld of targetFolders) {
    const fRes = await fetch(
      `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(`'${fld.id}' in parents and mimeType!='application/vnd.google-apps.folder' and trashed=false`)}&fields=files(id,name,size,modifiedTime)&pageSize=50`,
      { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }
    );
    const fData = await fRes.json().catch(() => null);
    for (const f of fData?.files || []) {
      out.push({
        id: String(f.id),
        name: String(f.name),
        size: Number(f.size || 0),
        url: `/api/gdrive/download/${f.id}?name=${encodeURIComponent(String(f.name))}`,
        folderName: fld.name,
        mtime: f.modifiedTime ? new Date(f.modifiedTime).getTime() : Date.now(),
      });
    }
  }
  return out.sort((a, b) => b.mtime - a.mtime);
}

export async function deleteDriveFile(fileId: string) {
  const token = await getDriveAccessToken();
  if (!token) return false;
  const res = await fetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(fileId)}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.ok || res.status === 404;
}

export async function saveDriveSetting(key: string, value: string) {
  await db.setting.upsert({ where: { key }, update: { value }, create: { key, value } });
}
