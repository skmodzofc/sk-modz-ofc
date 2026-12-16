import { db } from "./db";

const banCache = new Map<string, { banned: boolean; exp: number }>();

export async function isEmailBanned(email: string): Promise<boolean> {
  const clean = email.trim().toLowerCase();
  if (!clean) return false;
  const hit = banCache.get(clean);
  if (hit && hit.exp > Date.now()) return hit.banned;
  const row = await db.bannedEmail.findUnique({ where: { email: clean } });
  const banned = Boolean(row);
  banCache.set(clean, { banned, exp: Date.now() + 15000 });
  return banned;
}

export async function banEmailAuto(email: string, reason = "Unauthorized security violation"): Promise<void> {
  const clean = email.trim().toLowerCase();
  if (!clean) return;
  try {
    await db.bannedEmail.upsert({
      where: { email: clean },
      update: { reason } as any,
      create: { email: clean, reason } as any,
    });
    banCache.set(clean, { banned: true, exp: Date.now() + 60000 });
  } catch {}
}
