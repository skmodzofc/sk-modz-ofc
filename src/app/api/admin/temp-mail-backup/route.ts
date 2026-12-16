import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";

function makeMailId(address: string) {
  const secret = process.env.JWT_SECRET || process.env.GMAIL_APP_PASSWORD || "sk_mail_id_2026";
  return "SK" + crypto.createHmac("sha256", secret).update(address.toLowerCase()).digest("hex").toUpperCase().slice(0, 14);
}

export async function GET() {
  const gate = await requireAdmin("tempmail");
  if ("error" in gate) return gate.error;
  const rows = await db.tempMailBackup.findMany({ orderBy: { createdAt: "desc" } });
  const mails = rows.map((r) => {
    let sites = [];
    try { sites = JSON.parse(r.sitesJson || "[]"); } catch {}
    return {
      accessId: (r as any).accessId || makeMailId(r.address),
      address: r.address,
      token: r.token,
      createdAt: r.createdAt.toISOString(),
      sites,
      sellable: Boolean((r as any).sellable),
      sold: Boolean((r as any).sold),
    };
  });
  return NextResponse.json({ mails });
}

export async function POST(req: Request) {
  const gate = await requireAdmin("tempmail");
  if ("error" in gate) return gate.error;
  const body = await req.json().catch(() => null);
  const list = Array.isArray(body?.mails) ? body.mails : body?.address ? [body] : [];
  for (const item of list) {
    const address = String(item?.address ?? "").trim().toLowerCase();
    const token = String(item?.token ?? `custom|||${address}`);
    if (!address) continue;
    const sitesJson = JSON.stringify(Array.isArray(item?.sites) ? item.sites : []);
    await db.tempMailBackup.upsert({ where: { address }, update: { token, sitesJson }, create: { address, token, sitesJson } });
  }
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  const gate = await requireAdmin("tempmail");
  if ("error" in gate) return gate.error;
  const body = await req.json().catch(() => null);
  const address = String(body?.address ?? "").trim().toLowerCase();
  if (!address) return NextResponse.json({ error: "Address required" }, { status: 400 });
  await db.tempMailBackup.delete({ where: { address } }).catch(() => null);
  return NextResponse.json({ ok: true });
}

export async function PATCH(req: Request) {
  const gate = await requireAdmin("tempmail");
  if ("error" in gate) return gate.error;
  const body = await req.json().catch(() => null);
  const address = String(body?.address ?? "").trim().toLowerCase();
  if (!address) return NextResponse.json({ error: "Address required" }, { status: 400 });
  const sellable = Boolean(body?.sellable);
  const existing = await db.tempMailBackup.findUnique({ where: { address } }).catch(() => null);
  const wasSold = Boolean((existing as any)?.sold);
  const newId = sellable && (wasSold || !(existing as any)?.accessId)
    ? "SK" + crypto.randomBytes(7).toString("hex").toUpperCase()
    : ((existing as any)?.accessId || makeMailId(address));
  await db.tempMailBackup.update({
    where: { address },
    data: { sellable, accessId: newId, ...(sellable ? { sold: false } : {}) } as any,
  }).catch(() => null);
  return NextResponse.json({ ok: true, sellable, accessId: newId });
}
