import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";

export async function GET(req: Request) {
  const gate = await requireAdmin("stock");
  if ("error" in gate) return gate.error;

  const planId = Number(new URL(req.url).searchParams.get("planId"));
  if (!planId)
    return NextResponse.json({ error: "planId required." }, { status: 400 });

  const [available, sold, recent] = await Promise.all([
    db.stockKey.count({ where: { planId, status: "AVAILABLE" } }),
    db.stockKey.count({ where: { planId, status: "SOLD" } }),
    db.stockKey.findMany({
      where: { planId },
      orderBy: { id: "desc" },
      take: 50,
    }),
  ]);
  return NextResponse.json({ available, sold, keys: recent });
}

export async function POST(req: Request) {
  const gate = await requireAdmin("stock");
  if ("error" in gate) return gate.error;

  const body = await req.json().catch(() => null);
  const planId = Number(body?.planId);
  const keys: string[] = (Array.isArray(body?.keys) ? body.keys : [])
    .map((k: unknown) => String(k).trim())
    .filter((k: string) => k.length > 0);
  if (!planId || keys.length === 0)
    return NextResponse.json(
      { error: "Select a plan and paste at least one key." },
      { status: 400 }
    );

  const result = await db.stockKey.createMany({
    data: keys.map((value) => ({ planId, value })),
  });
  return NextResponse.json({ added: result.count });
}

export async function DELETE(req: Request) {
  const gate = await requireAdmin("stock");
  if ("error" in gate) return gate.error;

  const body = await req.json().catch(() => null);
  const id = Number(body?.id);
  const key = await db.stockKey.findUnique({ where: { id } });
  if (!key || key.status !== "AVAILABLE")
    return NextResponse.json(
      { error: "Only unsold keys can be deleted." },
      { status: 400 }
    );
  await db.stockKey.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
