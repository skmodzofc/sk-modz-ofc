import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";

export async function GET(req: Request) {
  const gate = await requireAdmin("orders");
  if ("error" in gate) return gate.error;

  const status = new URL(req.url).searchParams.get("status") || "";
  const orders = await db.order.findMany({
    where: status ? { status } : undefined,
    orderBy: { createdAt: "desc" },
    take: 100,
    include: { user: { select: { email: true, name: true } } },
  });
  return NextResponse.json({
    orders: orders.map((o) => ({
      id: o.id,
      date: o.createdAt,
      userEmail: o.user.email,
      userName: o.user.name,
      productName: o.productName,
      planLabel: o.planLabel,
      amount: o.amount,
      method: o.method,
      status: o.status,
      licenseKey: o.licenseKey,
      pspServer: (o as any).pspServer ?? 1,
      gatewayRef: o.gatewayRef,
    })),
  });
}

export async function DELETE(req: Request) {
  const gate = await requireAdmin("orders");
  if ("error" in gate) return gate.error;

  const body = await req.json().catch(() => null);
  const id = Number(body?.id);
  if (!id) return NextResponse.json({ error: "Invalid order ID" }, { status: 400 });

  await db.$transaction([
    db.licenseKey.deleteMany({ where: { orderId: id } }),
    db.order.delete({ where: { id } }),
  ]);
  return NextResponse.json({ ok: true });
}
