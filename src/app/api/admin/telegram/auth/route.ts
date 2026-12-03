import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";

async function saveSetting(key: string, value: string) {
  await db.setting.upsert({
    where: { key },
    update: { value },
    create: { key, value },
  });
}

export async function POST(req: Request) {
  const admin = await requireAdmin().catch(() => null);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const action = String(body.action || "");

  const rows = await db.setting.findMany({
    where: { key: { in: ["tg_api_id", "tg_api_hash", "tg_auth_pending"] } },
  });
  const s = Object.fromEntries(rows.map((r: { key: string; value: string }) => [r.key, r.value]));

  const apiId = Number(body.apiId || s.tg_api_id || 0);
  const apiHash = String(body.apiHash || s.tg_api_hash || "").trim();

  if (!apiId || !apiHash) {
    return NextResponse.json({ error: "API ID & API Hash required" }, { status: 400 });
  }

  let TelegramClient: typeof import("telegram").TelegramClient;
  let Api: typeof import("telegram").Api;
  let StringSession: typeof import("telegram/sessions").StringSession;
  try {
    const tg = await import("telegram");
    const sess = await import("telegram/sessions");
    TelegramClient = tg.TelegramClient;
    Api = tg.Api;
    StringSession = sess.StringSession;
  } catch (e) {
    return NextResponse.json(
      { error: "Telegram module loading on server — wait 15s & retry: " + (e instanceof Error ? e.message : "") },
      { status: 503 }
    );
  }

  if (action === "send_code") {
    let phone = String(body.phone || "").trim().replace(/\s+/g, "");
    if (/^01\d{9}$/.test(phone)) phone = "+88" + phone;
    if (phone && !phone.startsWith("+")) phone = "+" + phone;
    if (!/^\+\d{8,16}$/.test(phone)) {
      return NextResponse.json({ error: "Valid phone with country code required (e.g. +88013...)" }, { status: 400 });
    }

    await saveSetting("tg_api_id", String(apiId));
    await saveSetting("tg_api_hash", apiHash);
    await saveSetting("tg_phone", phone);

    const client = new TelegramClient(new StringSession(""), apiId, apiHash, { connectionRetries: 2 });
    try {
      await client.connect();
      const sent = await client.sendCode({ apiId, apiHash }, phone);
      const pendingSession = client.session.save() as unknown as string;
      await saveSetting(
        "tg_auth_pending",
        JSON.stringify({ phone, phoneCodeHash: sent.phoneCodeHash, pendingSession })
      );
      return NextResponse.json({ ok: true, step: "code" });
    } catch (e) {
      return NextResponse.json(
        { error: e instanceof Error ? e.message : "Failed to send OTP" },
        { status: 400 }
      );
    } finally {
      try { await client.disconnect(); } catch {}
    }
  }

  if (action === "verify") {
    const code = String(body.code || "").trim();
    const password = String(body.password || "").trim();
    if (!code) return NextResponse.json({ error: "OTP code required" }, { status: 400 });

    let pending: { phone: string; phoneCodeHash: string; pendingSession: string } | null = null;
    try { pending = JSON.parse(s.tg_auth_pending || "null"); } catch {}
    if (!pending) return NextResponse.json({ error: "Session expired, send OTP again" }, { status: 400 });

    const client = new TelegramClient(new StringSession(pending.pendingSession), apiId, apiHash, {
      connectionRetries: 2,
    });
    try {
      await client.connect();
      try {
        await client.invoke(
          new Api.auth.SignIn({
            phoneNumber: pending.phone,
            phoneCodeHash: pending.phoneCodeHash,
            phoneCode: code,
          })
        );
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes("SESSION_PASSWORD_NEEDED")) {
          if (!password) {
            return NextResponse.json({ error: "2FA Password required", need2fa: true }, { status: 400 });
          }
          await client.signInWithPassword(
            { apiId, apiHash },
            {
              password: async () => password,
              onError: async (e) => { throw e; },
            }
          );
        } else {
          throw err;
        }
      }

      await client.getMe();
      const finalSession = client.session.save() as unknown as string;
      await saveSetting("tg_session", finalSession);
      await saveSetting("tg_sync_enabled", "true");
      await saveSetting("tg_auth_pending", "");
      return NextResponse.json({ ok: true, connected: true });
    } catch (e) {
      return NextResponse.json(
        { error: e instanceof Error ? e.message : "Verification failed" },
        { status: 400 }
      );
    } finally {
      try { await client.disconnect(); } catch {}
    }
  }

  return NextResponse.json({ error: "Invalid action" }, { status: 400 });
}
