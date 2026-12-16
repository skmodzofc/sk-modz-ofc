import { db } from "./db";
import { skypayVerifyPayment } from "./skypay";
import { fulfillOrder } from "./fulfill";

export async function confirmGatewayRef(ref: string): Promise<boolean> {
  const order = await db.order.findFirst({ where: { gatewayRef: ref } });
  if (order) {
    if (order.status === "DELIVERED" && order.licenseKey) return true;
    const verifyResult = await skypayVerifyPayment(ref, order.amount);
    if (!verifyResult.ok) return false;

    const claimed = await db.order.updateMany({
      where: { id: order.id, status: "PENDING" },
      data: { status: "PAID" },
    });

    if (claimed.count > 0) {
      const done = await fulfillOrder(order.id);
      return done.ok;
    }

    // Another request already claimed it; wait briefly and re-check.
    await new Promise((r) => setTimeout(r, 1200));
    const fresh = await db.order.findUnique({ where: { id: order.id } });
    if (fresh?.status === "DELIVERED" && fresh.licenseKey) return true;
    if (fresh?.status === "PAID" && !fresh.licenseKey) {
      const done = await fulfillOrder(order.id);
      return done.ok;
    }
    return false;
  }

  const intent = await db.paymentIntent.findFirst({
    where: { gatewayRef: ref },
  });
  if (intent) {
    if (intent.status === "PAID") return true;
    const verifyResult = await skypayVerifyPayment(ref, intent.amount);
    if (!verifyResult.ok) return false;
    const claimed = await db.paymentIntent.updateMany({
      where: { id: intent.id, status: "PENDING" },
      data: { status: "PAID" },
    });
    if (claimed.count > 0) {
      await db.$transaction([
        db.user.update({
          where: { id: intent.userId },
          data: { walletBalance: { increment: intent.amount } },
        }),
        db.walletTx.create({
          data: {
            userId: intent.userId,
            type: "DEPOSIT",
            amount: intent.amount,
            note: "Wallet deposit (gateway)",
          },
        }),
      ]);
    }
    return true;
  }

  return false;
}

export async function confirmByLocalRef(localRef: string): Promise<boolean> {
  const m = /^(order|deposit)-(\d+)$/.exec(localRef);
  if (!m) return false;
  const id = Number(m[2]);
  if (m[1] === "order") {
    const order = await db.order.findUnique({ where: { id } });
    if (order?.gatewayRef) return confirmGatewayRef(order.gatewayRef);
  } else {
    const intent = await db.paymentIntent.findUnique({ where: { id } });
    if (intent?.gatewayRef) return confirmGatewayRef(intent.gatewayRef);
  }
  return false;
}
