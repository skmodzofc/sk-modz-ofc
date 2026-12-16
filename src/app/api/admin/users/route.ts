import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";

export async function GET(req: Request) {
  const gate = await requireAdmin("users");
  if ("error" in gate) return gate.error;

  const q = (new URL(req.url).searchParams.get("q") || "").trim();
  const [users, banned] = await Promise.all([
    db.user.findMany({
      where: q
        ? {
            OR: [
              { email: { contains: q, mode: "insensitive" } },
              { name: { contains: q, mode: "insensitive" } },
            ],
          }
        : undefined,
      orderBy: [{ role: "asc" }, { createdAt: "desc" }],
      take: 100,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        adminPerms: true,
        walletBalance: true,
        createdAt: true,
        _count: { select: { orders: true } },
      },
    }),
    db.bannedEmail.findMany({ orderBy: { createdAt: "desc" } }),
  ]);
  return NextResponse.json({ users, banned });
}

export async function POST(req: Request) {
  const gate = await requireAdmin("users");
  if ("error" in gate) return gate.error;

  const body = await req.json().catch(() => null);
  const email = String(body?.email ?? "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email to ban." }, { status: 400 });
  }
  const target = await db.user.findUnique({ where: { email } });
  if (target?.role === "ADMIN") {
    return NextResponse.json({ error: "Cannot ban an ADMIN account." }, { status: 400 });
  }
  await db.bannedEmail.upsert({
    where: { email },
    update: {},
    create: { email, reason: String(body?.reason || "Banned manually by Admin") } as any,
  });
  return NextResponse.json({ ok: true, email });
}

export async function DELETE(req: Request) {
  const gate = await requireAdmin("users");
  if ("error" in gate) return gate.error;

  const body = await req.json().catch(() => null);
  const email = String(body?.email ?? "").trim().toLowerCase();
  if (!email) {
    return NextResponse.json({ error: "Email required." }, { status: 400 });
  }
  await db.bannedEmail.deleteMany({ where: { email } });
  return NextResponse.json({ ok: true });
}

export async function PATCH(req: Request) {
  const gate = await requireAdmin("users");
  if ("error" in gate) return gate.error;
  const body = await req.json().catch(() => null);
  const userId = Number(body?.userId);
  const perms = Array.isArray(body?.adminPerms) ? body.adminPerms.map(String) : [];
  const enable = Boolean(body?.enable);
  if (!userId) return NextResponse.json({ error: "Invalid user" }, { status: 400 });
  const target = await db.user.findUnique({ where: { id: userId } });
  if (!target) {
    return NextResponse.json({ error: "User not found." }, { status: 404 });
  }
  const currentAdmin = (gate as { user: { id: number } }).user;
  if (target.id === currentAdmin.id) {
    return NextResponse.json({ error: "Cannot modify your own admin account." }, { status: 400 });
  }
  const role = enable && perms.length > 0 ? "SUBADMIN" : enable ? "SUBADMIN" : "USER";
  await db.user.update({
    where: { id: userId },
    data: { role, adminPerms: enable ? perms : [] } as any,
  });
  return NextResponse.json({ ok: true, role, adminPerms: enable ? perms : [] });
}
