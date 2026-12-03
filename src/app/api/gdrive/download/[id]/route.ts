import { NextResponse } from "next/server";
import { getDriveAccessToken } from "@/lib/gdrive";

function mimeForName(name: string, fallback = "application/octet-stream") {
  const low = name.toLowerCase();
  if (low.endsWith(".apk") || low.endsWith(".apks")) return "application/vnd.android.package-archive";
  if (low.endsWith(".mp4")) return "video/mp4";
  if (low.endsWith(".mkv")) return "video/x-matroska";
  if (low.endsWith(".mov")) return "video/quicktime";
  if (low.endsWith(".webm")) return "video/webm";
  if (low.endsWith(".zip")) return "application/zip";
  return fallback;
}

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  if (!/^[A-Za-z0-9_-]{10,}$/.test(id)) {
    return NextResponse.json({ error: "Invalid file ID." }, { status: 400 });
  }
  const token = await getDriveAccessToken();
  if (!token) {
    return NextResponse.json({ error: "Drive storage unavailable." }, { status: 503 });
  }

  const u = new URL(req.url);
  let filename = (u.searchParams.get("name") || "").trim();
  const rangeHeader = req.headers.get("range");

  const driveHeaders: Record<string, string> = {
    Authorization: `Bearer ${token}`,
  };
  if (rangeHeader) driveHeaders["Range"] = rangeHeader;

  const filePromise = fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(id)}?alt=media`,
    { headers: driveHeaders, cache: "no-store" }
  );

  let sizeHeader: string | null = null;
  let metaMime = "application/octet-stream";

  if (!filename) {
    const [metaRes, fileRes] = await Promise.all([
      fetch(
        `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(id)}?fields=name,mimeType,size`,
        { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }
      ),
      filePromise,
    ]);
    if (metaRes.ok) {
      const meta = await metaRes.json().catch(() => null);
      if (meta?.name) filename = String(meta.name);
      if (meta?.mimeType) metaMime = String(meta.mimeType);
      if (meta?.size) sizeHeader = String(meta.size);
    }
    if ((!fileRes.ok && fileRes.status !== 206) || !fileRes.body) {
      return NextResponse.json({ error: "Download failed." }, { status: fileRes.status === 404 ? 404 : 502 });
    }
    const safeName = (filename || "file.apk").replace(/["\r\n]+/g, "_");
    const headers = new Headers();
    headers.set("Content-Type", mimeForName(safeName, fileRes.headers.get("content-type") || metaMime));
    headers.set("Content-Disposition", `attachment; filename="${safeName}"`);
    headers.set("Accept-Ranges", "bytes");
    const cr = fileRes.headers.get("content-range");
    if (cr) headers.set("Content-Range", cr);
    const cl = fileRes.headers.get("content-length") || (!rangeHeader ? sizeHeader : null);
    if (cl) headers.set("Content-Length", cl);
    headers.set("Cache-Control", "no-store");
    return new NextResponse(fileRes.body, { status: fileRes.status, headers });
  }

  const fileRes = await filePromise;
  if ((!fileRes.ok && fileRes.status !== 206) || !fileRes.body) {
    return NextResponse.json({ error: "Download failed." }, { status: fileRes.status === 404 ? 404 : 502 });
  }
  const safeName = filename.replace(/["\r\n]+/g, "_");
  const headers = new Headers();
  headers.set("Content-Type", mimeForName(safeName, fileRes.headers.get("content-type") || "application/octet-stream"));
  headers.set("Content-Disposition", `attachment; filename="${safeName}"`);
  headers.set("Accept-Ranges", "bytes");
  const cr = fileRes.headers.get("content-range");
  if (cr) headers.set("Content-Range", cr);
  const cl = fileRes.headers.get("content-length");
  if (cl) headers.set("Content-Length", cl);
  headers.set("Cache-Control", "no-store");
  return new NextResponse(fileRes.body, { status: fileRes.status, headers });
}
