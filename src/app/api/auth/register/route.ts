import { NextResponse } from "next/server";
import { licenseGuard } from "@/lib/license";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { isEmailBanned } from "@/lib/ban";
import { createSession } from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

export async function POST(req: Request) {
  const blocked = await licenseGuard();
  if (blocked) return blocked;

  const ip = getClientIp(req);
  const limiter = checkRateLimit(`register:${ip}`, 5, 10 * 60 * 1000);
  if (!limiter.allowed) {
    return NextResponse.json(
      { error: "Too many registration attempts. Please wait a few minutes." },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => null);
  const name = String(body?.name ?? "").trim();
  const email = String(body?.email ?? "").trim().toLowerCase();
  const password = String(body?.password ?? "");
  const gender = String(body?.gender ?? "Male");

  if (name.length < 2)
    return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (password.length < 6)
    return NextResponse.json({ error: "Password must be at least 6 characters." }, { status: 400 });

  if (await isEmailBanned(email)) return NextResponse.json({ error: "This email has been banned from creating an account." }, { status: 403 });
  const existing = await db.user.findUnique({ where: { email } });
  if (existing)
    return NextResponse.json(
      { error: "An account with this email already exists. Please log in." },
      { status: 409 }
    );

  const user = await db.user.create({
    data: {
      name,
      email,
      gender,
      passwordHash: await bcrypt.hash(password, 10),
    },
  });

  await createSession(user.id);
  return NextResponse.json({
    user: { id: user.id, name: user.name, email: user.email, walletBalance: user.walletBalance, role: user.role },
  });
}
