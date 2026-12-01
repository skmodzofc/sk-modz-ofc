import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

async function checkAdmin() {
  const user = await getSessionUser();
  if (!user) return false;
  const isOwner = user.role === "ADMIN" && user.email.toLowerCase() === "mdshakibkhan293@gmail.com";
  const isSub = user.role === "SUBADMIN";
  if (!isOwner && !isSub) return false;
  return true;
}

export async function GET() {
  if (!(await checkAdmin())) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const coupons = await db.coupon.findMany({ orderBy: { id: "desc" } });
  return NextResponse.json({ coupons });
}

export async function POST(req: Request) {
  if (!(await checkAdmin())) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json().catch(() => null);
  const code = String(body?.code ?? "").trim().toUpperCase();
  const type = String(body?.type ?? "PERCENT").toUpperCase() === "FIXED" ? "FIXED" : "PERCENT";
  const value = Math.floor(Number(body?.value ?? 0));
  const maxUses = Math.max(0, Math.floor(Number(body?.maxUses ?? 0)));

  if (!code || value <= 0) {
    return NextResponse.json({ error: "Valid code and positive value required." }, { status: 400 });
  }
  if (type === "PERCENT" && value > 99) {
    return NextResponse.json({ error: "Percent discount must be between 1 and 99." }, { status: 400 });
  }

  try {
    const coupon = await db.coupon.create({
      data: { code, type, value, maxUses, active: true },
    });
    return NextResponse.json({ coupon });
  } catch {
    return NextResponse.json({ error: "Coupon code already exists." }, { status: 409 });
  }
}

export async function PATCH(req: Request) {
  if (!(await checkAdmin())) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json().catch(() => null);
  const id = Number(body?.id);
  const active = Boolean(body?.active);
  if (!id) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  const coupon = await db.coupon.update({ where: { id }, data: { active } });
  return NextResponse.json({ coupon });
}

export async function DELETE(req: Request) {
  if (!(await checkAdmin())) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json().catch(() => null);
  const id = Number(body?.id);
  if (!id) return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
  await db.coupon.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
