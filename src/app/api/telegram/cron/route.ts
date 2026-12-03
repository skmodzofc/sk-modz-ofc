import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { syncTelegramChannels } from "@/lib/tgSync";

export async function GET(req: Request) {
  const host = req.headers.get("host") || "";
  if (!host.startsWith("127.0.0.1") && !host.startsWith("localhost")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const en = await db.setting.findUnique({ where: { key: "tg_sync_enabled" } });
  if (en?.value !== "true") {
    return NextResponse.json({ ok: true, skipped: true });
  }
  const res = await syncTelegramChannels();
  return NextResponse.json(res);
}
