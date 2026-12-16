import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";

type PlanInput = {
  id?: number;
  label: string;
  price: number;
  available: boolean;
  delivery: string;
  pspProductId: string | null;
  pspProductId2?: string | null;
  pspProductId3?: string | null;
};

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const gate = await requireAdmin("products");
  if ("error" in gate) return gate.error;

  const id = Number((await params).id);
  const body = await req.json().catch(() => null);
  if (!body)
    return NextResponse.json({ error: "Invalid body." }, { status: 400 });

  await db.product.update({
    where: { id },
    data: {
      name: String(body.name ?? ""),
      category: String(body.category ?? "root"),
      image: String(body.image ?? ""),
      badge: body.badge || null,
      active: !!body.active,
      supportsReset: !!body.supportsReset,
    },
  });

  // Replace the plan set: update by id, create new, delete removed.
  const plans: PlanInput[] = Array.isArray(body.plans) ? body.plans : [];
  const existing = await db.plan.findMany({ where: { productId: id } });
  const keepIds = new Set(
    plans.filter((p) => p.id).map((p) => Number(p.id))
  );
  for (const old of existing) {
    if (!keepIds.has(old.id)) {
      await db.plan.delete({ where: { id: old.id } }).catch(() => null);
    }
  }
  let sort = 0;
  for (const p of plans as any[]) {
    sort += 1;
    const data = {
      label: String(p.label ?? ""),
      price: Number(p.price) || 0,
      available: !!p.available,
      delivery: ["PSP", "PSP2", "PSP3", "PSP4", "PSP5", "TEMPMAIL"].includes(p.delivery) ? p.delivery : "STOCK",
      pspProductId: p.pspProductId || null,
      pspProductId2: p.pspProductId2 || null,
      pspProductId3: p.pspProductId3 || null,
          pspProductId4: p.pspProductId4 ? String(p.pspProductId4).trim() : null,
          pspProductId5: p.pspProductId5 ? String(p.pspProductId5).trim() : null,
      sort,
    };
    if (p.id) {
      await db.plan.update({ where: { id: Number(p.id) }, data });
    } else {
      await db.plan.create({ data: { ...data, productId: id } });
    }
  }

  const product = await db.product.findUnique({
    where: { id },
    include: { plans: { orderBy: { sort: "asc" } } },
  });
  return NextResponse.json({ product });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const gate = await requireAdmin("products");
  if ("error" in gate) return gate.error;

  const id = Number((await params).id);
  try {
    await db.product.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: e instanceof Error ? e.message : "Delete failed." }, { status: 500 });
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const gate = await requireAdmin("products");
  if ("error" in gate) return gate.error;

  const id = Number((await params).id);
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid body." }, { status: 400 });

  const data: Record<string, string | null> = {};
  if ("setupVideoUrl" in body) {
    data.setupVideoUrl = body.setupVideoUrl ? String(body.setupVideoUrl).trim() : null;
  }
  if ("apkFileUrl" in body) {
    data.apkFileUrl = body.apkFileUrl ? String(body.apkFileUrl).trim() : null;
  }
  const product = await db.product.update({ where: { id }, data });
  return NextResponse.json({ product });
}
