import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Please login first." }, { status: 401 });
  }
  const body = await req.json().catch(() => null);
  const avatarUrl = String(body?.avatarUrl ?? "").trim();
  if (!/^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/.test(avatarUrl)) {
    return NextResponse.json({ error: "Invalid image format." }, { status: 400 });
  }
  if (avatarUrl.length > 180000) {
    return NextResponse.json({ error: "Image too large." }, { status: 400 });
  }
  await db.user.update({
    where: { id: user.id },
    data: { avatarUrl },
  });
  return NextResponse.json({ ok: true, avatarUrl });
}

export async function DELETE() {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Please login first." }, { status: 401 });
  }
  await db.user.update({
    where: { id: user.id },
    data: { avatarUrl: null },
  });
  return NextResponse.json({ ok: true });
}
