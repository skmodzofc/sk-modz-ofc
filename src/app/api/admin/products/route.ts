import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";

export async function GET() {
  const gate = await requireAdmin("products");
  if ("error" in gate) return gate.error;

  const products = await db.product.findMany({
    orderBy: { sort: "asc" },
    include: {
      plans: {
        orderBy: { sort: "asc" },
        include: { _count: { select: { stockKeys: true } } },
      },
    },
  });
  return NextResponse.json({ products });
}

export async function POST(req: Request) {
  const gate = await requireAdmin("products");
  if ("error" in gate) return gate.error;

  const body = await req.json().catch(() => null);
  const name = String(body?.name ?? "").trim();
  if (!name)
    return NextResponse.json({ error: "Name is required." }, { status: 400 });

  const count = await db.product.count();
  const product = await db.product.create({
    data: {
      name,
      category: String(body?.category ?? "root"),
      image: String(body?.image ?? ""),
      badge: body?.badge || null,
      sort: count + 1,
    },
  });
  return NextResponse.json({ product });
}
