import { db } from "@/lib/db";
import { ensureProductFolder, getDriveAccessToken } from "@/lib/gdrive";

const APK_EXTS = [".apk", ".apks", ".zip", ".rar", ".7z", ".kpm", ".obb", ".ipa", ".exe", ".mp4", ".mkv", ".mov"];

export function normalizeChannel(raw: string): string {
  const s = raw.trim();
  if (!s) return "";
  const m = s.match(/(?:https?:\/\/)?(?:t\.me|telegram\.me)\/([A-Za-z0-9_+]+)(?:\/\d+)?/i);
  if (m) return m[1].startsWith("+") ? `https://t.me/${m[1]}` : m[1];
  return s.replace(/^@/, "");
}

async function getSettingsMap() {
  const rows = await db.setting.findMany();
  return Object.fromEntries(rows.map((r: { key: string; value: string }) => [r.key, r.value]));
}

export async function saveSetting(key: string, value: string) {
  await db.setting.upsert({
    where: { key },
    update: { value },
    create: { key, value },
  });
}

async function appendLog(msg: string) {
  const s = await getSettingsMap();
  let logs: Array<{ time: string; msg: string }> = [];
  try {
    logs = JSON.parse(s.tg_sync_logs || "[]");
  } catch {}
  logs.unshift({ time: new Date().toISOString(), msg });
  await saveSetting("tg_sync_logs", JSON.stringify(logs.slice(0, 20)));
}

export async function classifyNoticeWithGemini(
  geminiKey: string,
  productName: string,
  text: string
): Promise<{ status: "OFFLINE" | "ONLINE" | "NEUTRAL"; reason: string }> {
  const clean = text.trim();
  if (clean.length < 4) return { status: "NEUTRAL", reason: "too short" };

  const low = clean.toLowerCase();
  if (/\b(server off|mod off|panel off|currently off|under maintenance|server maintenance|currently offline|server offline|server down|updating server|do not use|temporarily disabled|maintenance mode)\b|server\s+off/i.test(low)) {
    return { status: "OFFLINE", reason: "maintenance/offline notice" };
  }
  if (/\b(server on|back online|server is online|now online|maintenance complete|maintenance finished|safe to play|keys working|update complete)\b|server\s+on/i.test(low)) {
    return { status: "ONLINE", reason: "online/safe notice" };
  }

  if (geminiKey) {
    try {
      const prompt = `You are monitoring an official Telegram channel for the software/mod product "${productName}".
Analyze this announcement and classify whether the product server/app is currently OFFLINE (server off, maintenance, down, updating, unsafe, disabled, closed) or ONLINE (server on, back online, maintenance finished, safe to play, working, live) or NEUTRAL (general info, promo, unrelated).
Return ONLY valid JSON: {"status":"OFFLINE"|"ONLINE"|"NEUTRAL","reason":"max 6 words"}

Announcement:
${clean.slice(0, 1200)}`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.1, maxOutputTokens: 120 },
          }),
        }
      );
      if (res.ok) {
        const data = await res.json();
        const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
        const jm = raw.match(/\{[\s\S]*\}/);
        if (jm) {
          const parsed = JSON.parse(jm[0]);
          const st = String(parsed.status || "").toUpperCase();
          if (st === "OFFLINE" || st === "ONLINE" || st === "NEUTRAL") {
            return { status: st, reason: String(parsed.reason || st) };
          }
        }
      }
    } catch {}
  }

  return { status: "NEUTRAL", reason: "no status change" };
}

async function uploadBufferToDrive(
  token: string,
  folderId: string,
  fileName: string,
  mimeType: string,
  buf: Buffer
): Promise<string> {
  const initRes = await fetch(
    "https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,name",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json; charset=UTF-8",
        "X-Upload-Content-Type": mimeType,
        "X-Upload-Content-Length": String(buf.length),
      },
      body: JSON.stringify({ name: fileName, parents: [folderId] }),
    }
  );
  if (!initRes.ok) throw new Error(`Drive init failed (${initRes.status})`);
  const sessionUri = initRes.headers.get("location");
  if (!sessionUri) throw new Error("Missing Drive sessionUri");

  const putRes = await fetch(sessionUri, {
    method: "PUT",
    headers: {
      "Content-Type": mimeType,
      "Content-Length": String(buf.length),
    },
    body: new Uint8Array(buf),
  });
  if (!putRes.ok) throw new Error(`Drive PUT failed (${putRes.status})`);
  const d = await putRes.json();
  return `/api/gdrive/download/${d.id}?name=${encodeURIComponent(fileName)}`;
}

let syncRunning = false;

export async function syncTelegramChannels(onlyProductId?: number) {
  if (syncRunning) return { ok: false, message: "Sync already running" };
  syncRunning = true;
  const results: string[] = [];

  let client: import("telegram").TelegramClient | null = null;
  try {
    const s = await getSettingsMap();
    const apiId = Number(s.tg_api_id || 0);
    const apiHash = (s.tg_api_hash || "").trim();
    const session = (s.tg_session || "").trim();
    const geminiKey = (s.gemini_api_key || "").trim();

    if (!apiId || !apiHash || !session) {
      return { ok: false, message: "Telegram not connected yet" };
    }

    let channels: Record<string, string> = {};
    let lastIds: Record<string, number> = {};
    try { channels = JSON.parse(s.tg_channels || "{}"); } catch {}
    try { lastIds = JSON.parse(s.tg_last_msg_ids || "{}"); } catch {}

    const entries = Object.entries(channels).filter(([pid, ch]) => {
      if (!ch || !ch.trim()) return false;
      if (onlyProductId !== undefined) return Number(pid) === onlyProductId;
      return true;
    });

    if (entries.length === 0) {
      return { ok: true, results: ["No Telegram channels linked"] };
    }

    const { TelegramClient, Api } = await import("telegram");
    const { StringSession } = await import("telegram/sessions");
    client = new TelegramClient(new StringSession(session), apiId, apiHash, {
      connectionRetries: 2,
    });
    await client.connect();

    const driveToken = await getDriveAccessToken();

    for (const [pidStr, rawChannel] of entries) {
      const pid = Number(pidStr);
      const prod = await db.product.findUnique({ where: { id: pid } });
      if (!prod) continue;

      const target = normalizeChannel(rawChannel);
      if (!target) continue;

      try {
        const msgs = await client.getMessages(target, { limit: 5 });
        if (!msgs || msgs.length === 0) continue;

        const prevLastId = Number(lastIds[pidStr] || 0);
        const freshMsgs = prevLastId > 0
          ? msgs.filter((m) => m.id > prevLastId).sort((a, b) => a.id - b.id)
          : msgs.slice(0, 5).sort((a, b) => a.id - b.id);

        let maxId = prevLastId;
        for (const m of msgs) {
          if (m.id > maxId) maxId = m.id;
        }

        for (const msg of freshMsgs) {
          // 1. Check for APK / archive attachment
          const doc = (msg.media as unknown as { document?: import('telegram').Api.Document })?.document;
          if (doc && driveToken) {
            const attr = doc.attributes?.find((a) => typeof (a as { fileName?: string }).fileName === "string") as { fileName?: string } | undefined;
            const fileName = attr?.fileName || "";
            const lower = fileName.toLowerCase();
            const MAX_TG_AUTO_BYTES = 80 * 1024 * 1024;
            const fSize = Number((doc as { size?: bigint | number }).size || 0);
            if (fileName && APK_EXTS.some((ext) => lower.endsWith(ext))) {
              if (fSize > MAX_TG_AUTO_BYTES) {
                results.push(`⚠️ Skipped large file ${fileName} (${Math.round(fSize / 1048576)}MB) to protect RAM`);
                continue;
              }
              const dl = await client.downloadMedia(msg, {});
              if (Buffer.isBuffer(dl) && dl.length > 0) {
                const folderId = await ensureProductFolder(driveToken, prod.name);
                const mime = lower.endsWith(".apk")
                  ? "application/vnd.android.package-archive"
                  : "application/octet-stream";
                const url = await uploadBufferToDrive(driveToken, folderId, fileName, mime, dl);
                await db.product.update({
                  where: { id: pid },
                  data: { apkFileUrl: url },
                });
                const note = `📥 ${prod.name}: Uploaded ${fileName} from Telegram`;
                results.push(note);
                await appendLog(note);
              }
            }
          }

          // 2. Check text announcement with Gemini AI
          const txt = (msg.message || "").trim();
          if (txt.length >= 6) {
            const verdict = await classifyNoticeWithGemini(geminiKey, prod.name, txt);
            if (verdict.status === "OFFLINE" && prod.badge !== "OFFLINE") {
              await db.product.update({ where: { id: pid }, data: { badge: "OFFLINE" } });
              const note = `🔴 AI set ${prod.name} OFFLINE (${verdict.reason})`;
              results.push(note);
              await appendLog(note);
            } else if (verdict.status === "ONLINE" && prod.badge === "OFFLINE") {
              await db.product.update({ where: { id: pid }, data: { badge: "ONLINE" } });
              const note = `🟢 AI set ${prod.name} ONLINE (${verdict.reason})`;
              results.push(note);
              await appendLog(note);
            }
          }
        }

        lastIds[pidStr] = maxId;
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Channel sync failed";
        if (msg.includes("AUTH_KEY_UNREGISTERED") || msg.includes("SESSION_REVOKED")) {
          await saveSetting("tg_session", "");
          await saveSetting("tg_sync_enabled", "false");
          results.push("⚠️ Telegram session expired — please re-login with OTP once.");
          break;
        }
        results.push(`⚠️ ${prod.name}: ${msg}`);
      }
    }

    await saveSetting("tg_last_msg_ids", JSON.stringify(lastIds));
    return { ok: true, results };
  } finally {
    try {
      await client?.disconnect();
    } catch {}
    syncRunning = false;
  }
}
