import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

function makeMailId(address: string) {
  const secret = process.env.JWT_SECRET || process.env.GMAIL_APP_PASSWORD || "sk_mail_id_2026";
  return "SK" + crypto.createHmac("sha256", secret).update(address.toLowerCase()).digest("hex").toUpperCase().slice(0, 14);
}

async function isAuthorized(req: Request) {
  const key = req.headers.get("x-api-key") || "";
  const secret = process.env.INTERNAL_API_KEY || process.env.JWT_SECRET;
  if (key && secret && key === secret) return true;
  const user = await getSessionUser();
  return user?.role === "ADMIN";
}

export async function GET(req: Request) {
  if (!(await isAuthorized(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const rows = await db.tempMailBackup.findMany();
  const available = rows.filter((r: any) => r.sellable === true && r.sold !== true);
  return NextResponse.json({ availableCount: available.length });
}

export async function POST(req: Request) {
  if (!(await isAuthorized(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const rows = await db.tempMailBackup.findMany({ orderBy: { createdAt: "asc" } });
  const target = rows.find((r: any) => r.sellable === true && r.sold !== true);
  if (!target) {
    return NextResponse.json({ success: false, error: "No checked mail available for sale." }, { status: 404 });
  }
  await db.tempMailBackup.update({
    where: { id: target.id },
    data: { sellable: false, sold: true } as any,
  });
  const accessId = (target as any).accessId || makeMailId(target.address);
  return NextResponse.json({
    success: true,
    email: target.address,
    accessId,
    inboxUrl: `https://skmodz.com/temp-mail?id=${accessId}`,
  });
}
