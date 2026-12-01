import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";
import { fulfillOrder } from "@/lib/fulfill";

/**
 * Manually fulfil a paid order (e.g. after the admin confirms a gateway
 * payment by hand) or retry a failed delivery.
 */
export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const gate = await requireAdmin();
  if ("error" in gate) return gate.error;

  const id = Number((await params).id);
  const order = await db.order.findUnique({ where: { id } });
  if (!order)
    return NextResponse.json({ error: "Order not found." }, { status: 404 });
  if (order.status === "PENDING")
    await db.order.update({ where: { id }, data: { status: "PAID" } });

  const done = await fulfillOrder(id);
  if (!done.ok)
    return NextResponse.json({ error: done.error }, { status: 409 });
  return NextResponse.json({ ok: true, licenseKey: done.key });
}
