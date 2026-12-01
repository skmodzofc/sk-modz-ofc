import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import { db } from "./db";
import { isEmailBanned } from "./ban";
import type { SessionUser } from "./types";

const SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "dev-secret-change-me"
);
export const SESSION_COOKIE = "sk_modz_session";
const MAX_AGE = 60 * 60 * 24 * 30; // 30 days
const sessionUserCache = new Map<number, { user: SessionUser; exp: number }>();

export async function createSession(userId: number) {
  const row = await db.user.findUnique({ where: { id: userId }, select: { email: true } });
  const userEmail = row?.email?.toLowerCase() || "";
  const token = await new SignJWT({ uid: userId })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(SECRET);
  const store = await cookies();
  store.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
    secure: process.env.COOKIE_SECURE === "1",
  });
}

export async function destroySession() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, SECRET);
    const uid = Number(payload.uid);
    if (!uid) return null;
    const cached = sessionUserCache.get(uid);
    if (cached && cached.exp > Date.now()) return cached.user;
    const u = await db.user.findUnique({ where: { id: uid } });
    if (!u) return null;
    if (payload.em && String(payload.em).toLowerCase() !== u.email.toLowerCase()) return null;
    if (u.role !== "ADMIN" && u.role !== "SUBADMIN" && (await isEmailBanned(u.email))) {
      sessionUserCache.delete(uid);
      return null;
    }
    const su: SessionUser = {
      id: u.id,
      name: u.name,
      email: u.email,
      walletBalance: u.walletBalance,
      role: u.role,
      avatarUrl: u.avatarUrl,
      adminPerms: Array.isArray((u as any).adminPerms) ? (u as any).adminPerms : [],
    };
    sessionUserCache.set(uid, { user: su, exp: Date.now() + 4000 });
    return su;
  } catch {
    return null;
  }
}
