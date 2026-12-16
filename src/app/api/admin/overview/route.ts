import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";

export async function GET() {
  const gate = await requireAdmin("overview");
  if ("error" in gate) return gate.error;

  const [users, orders, revenue, keys, liability, pending, recent] =
    await Promise.all([
      db.user.count(),
      db.order.count(),
      db.order.aggregate({
        _sum: { amount: true },
        where: { status: { in: ["PAID", "DELIVERED"] } },
      }),
      db.licenseKey.count(),
      db.user.aggregate({ _sum: { walletBalance: true } }),
      db.order.count({ where: { status: "PENDING" } }),
      db.order.findMany({
        orderBy: { createdAt: "desc" },
        take: 10,
        include: { user: { select: { email: true, name: true } } },
      }),
    ]);

  return NextResponse.json({
    users,
    orders,
    revenue: revenue._sum.amount ?? 0,
    keysDelivered: keys,
    walletLiability: liability._sum.walletBalance ?? 0,
    pendingOrders: pending,
    recentOrders: recent.map((o) => ({
      id: o.id,
      date: o.createdAt,
      userEmail: o.user.email,
      productName: o.productName,
      planLabel: o.planLabel,
      amount: o.amount,
      method: o.method,
      status: o.status,
      licenseKey: o.licenseKey,
    })),
  });
}
