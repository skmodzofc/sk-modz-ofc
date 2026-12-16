import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { getDriveStorageInfo } from "@/lib/gdrive";
import { db } from "@/lib/db";

export async function GET() {
  const gate = await requireAdmin("products");
  if ("error" in gate) return gate.error;
  return NextResponse.json(await getDriveStorageInfo());
}

export async function DELETE() {
  const gate = await requireAdmin("products");
  if ("error" in gate) return gate.error;
  await db.setting.deleteMany({ where: { key: { in: ["gdrive_refresh_token", "gdrive_email"] } } });
  return NextResponse.json({ ok: true });
}
