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

export async function GET() {
  const admin = await requireAdmin().catch(() => null);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const rows = await db.setting.findMany({
    where: {
      key: {
        in: ["tg_api_id", "tg_api_hash", "tg_phone", "tg_session", "tg_sync_enabled", "tg_channels", "tg_sync_logs"],
      },
    },
  });
  const s = Object.fromEntries(rows.map((r: { key: string; value: string }) => [r.key, r.value]));

  let channels: Record<string, string> = {};
  let logs: Array<{ time: string; msg: string }> = [];
  try { channels = JSON.parse(s.tg_channels || "{}"); } catch {}
  try { logs = JSON.parse(s.tg_sync_logs || "[]"); } catch {}

  return NextResponse.json({
    connected: Boolean(s.tg_session?.trim()),
    syncEnabled: s.tg_sync_enabled === "true",
    apiId: s.tg_api_id || "",
    apiHash: s.tg_api_hash || "",
    phone: s.tg_phone || "",
    hasApiHash: Boolean(s.tg_api_hash?.trim()),
    channels,
    logs,
  });
}

export async function POST(req: Request) {
  const admin = await requireAdmin().catch(() => null);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  if (typeof body.apiId === "string") {
    await saveSetting("tg_api_id", body.apiId.trim());
  }
  if (typeof body.apiHash === "string") {
    await saveSetting("tg_api_hash", body.apiHash.trim());
  }
  if (typeof body.phone === "string") {
    await saveSetting("tg_phone", body.phone.trim());
  }
  if (typeof body.syncEnabled === "boolean") {
    await saveSetting("tg_sync_enabled", body.syncEnabled ? "true" : "false");
  }
  if (body.channels && typeof body.channels === "object") {
    await saveSetting("tg_channels", JSON.stringify(body.channels));
  }
  if (body.productId !== undefined && typeof body.channel === "string") {
    const row = await db.setting.findUnique({ where: { key: "tg_channels" } });
    let cur: Record<string, string> = {};
    try { cur = JSON.parse(row?.value || "{}"); } catch {}
    if (body.channel.trim()) cur[String(body.productId)] = body.channel.trim();
    else delete cur[String(body.productId)];
    await saveSetting("tg_channels", JSON.stringify(cur));
  }
  return NextResponse.json({ ok: true });
}

export async function DELETE() {
  const admin = await requireAdmin().catch(() => null);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await saveSetting("tg_session", "");
  await saveSetting("tg_sync_enabled", "false");
  return NextResponse.json({ ok: true });
}
