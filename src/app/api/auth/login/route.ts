import { NextResponse } from "next/server";
import { licenseGuard } from "@/lib/license";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";
import { isEmailBanned, banEmailAuto } from "@/lib/ban";
import { createSession } from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const failTracker = new Map<string, { n: number; exp: number }>();

export async function POST(req: Request) {
  const blocked = await licenseGuard();
  if (blocked) return blocked;

  const ip = getClientIp(req);
  const limiter = checkRateLimit(`login:${ip}`, 10, 60 * 1000);
  if (!limiter.allowed) {
    return NextResponse.json(
      { error: "Too many login attempts. Please wait 1 minute." },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => null);
  const email = String(body?.email ?? "").trim().toLowerCase();
  const password = String(body?.password ?? "");

  if (/(<script|union\s+select|'\s*or\s*1=1)/i.test(email + password)) {
    if (email.includes("@")) await banEmailAuto(email, "Suspicious exploit / injection attempt at login");
    return NextResponse.json({ error: "Security violation detected. Account banned." }, { status: 403 });
  }
  if (await isEmailBanned(email)) return NextResponse.json({ error: "This email has been banned." }, { status: 403 });
  const user = await db.user.findUnique({ where: { email } });
  if (user && !user.passwordHash) {
    return NextResponse.json(
      { error: "This account was created with Google sign-in. Please use the Google button." },
      { status: 401 }
    );
  }
  if (!user || !(await bcrypt.compare(password, user.passwordHash as string))) {
    const now = Date.now();
    const cur = failTracker.get(email);
    const nextN = cur && cur.exp > now ? cur.n + 1 : 1;
    failTracker.set(email, { n: nextN, exp: now + 600000 });
    if (nextN >= 6 && user?.role !== "ADMIN") {
      await banEmailAuto(email, "Brute-force password attempt (6+ failed logins)");
    }
    return NextResponse.json(
      { error: "Invalid email or password." },
      { status: 401 }
    );
  }

  await createSession(user.id);
  return NextResponse.json({
    user: { id: user.id, name: user.name, email: user.email, walletBalance: user.walletBalance, role: user.role },
  });
}
