import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";

export async function GET() {
  const gate = await requireAdmin();
  if ("error" in gate) return gate.error;
  const buyers = await db.topBuyer.findMany({ orderBy: { sort: "asc" } });
  return NextResponse.json({ buyers });
}

export async function PUT(req: Request) {
  const gate = await requireAdmin();
  if ("error" in gate) return gate.error;

  const body = await req.json().catch(() => null);
  const rows: { name: string; orders: number; spent: number }[] = Array.isArray(
    body?.buyers
  )
    ? body.buyers
    : [];

  await db.$transaction([
    db.topBuyer.deleteMany(),
    ...rows
      .filter((r) => String(r.name ?? "").trim().length > 0)
      .map((r, i) =>
        db.topBuyer.create({
          data: {
            name: String(r.name).trim(),
            orders: Number(r.orders) || 0,
            spent: Number(r.spent) || 0,
            sort: i + 1,
          },
        })
      ),
  ]);
  const buyers = await db.topBuyer.findMany({ orderBy: { sort: "asc" } });
  return NextResponse.json({ buyers });
}
