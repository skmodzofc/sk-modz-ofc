import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { sendOrderAlert } from "@/lib/tgAlert";
import { skypayVerifyPayment } from "@/lib/skypay";
import { fulfillOrder } from "@/lib/fulfill";

function getOrigin(req: Request): string {
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (host && !host.includes("localhost") && !host.startsWith("127.")) {
    const proto = req.headers.get("x-forwarded-proto") || "https";
    return `${proto}://${host}`;
  }
  return process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin;
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const origin = getOrigin(req);
  const orderId = Number(url.searchParams.get("orderId"));
  const intentId = Number(url.searchParams.get("intentId"));
  const trxId = url.searchParams.get("transactionId") || url.searchParams.get("transaction_id");

  if (orderId) {
    const order = await db.order.findUnique({ where: { id: orderId } });
    if (!order) return NextResponse.redirect(new URL("/?payment=failed", origin));
    if (order.status === "DELIVERED" && order.licenseKey) {
      return NextResponse.redirect(new URL("/profile?payment=success", origin));
    }
    if (order.status !== "PENDING" && order.status !== "PAID") {
      return NextResponse.redirect(new URL("/?payment=failed", origin));
    }

    const refToVerify = trxId || order.gatewayRef;
    if (!refToVerify) return NextResponse.redirect(new URL("/?payment=failed", origin));

    // Anti-replay: Prevent using a transaction ID already applied to another order or deposit
    if (trxId) {
      const [usedOrder, usedIntent] = await Promise.all([
        db.order.findFirst({
          where: {
            gatewayRef: trxId,
            NOT: { id: order.id },
            status: { in: ["PAID", "DELIVERED"] },
          },
        }),
        db.paymentIntent.findFirst({
          where: {
            gatewayRef: trxId,
            status: "PAID",
          },
        }),
      ]);
      if (usedOrder || usedIntent) {
        console.error("REPLAY_PREVENTED: trxId used elsewhere", trxId);
        return NextResponse.redirect(new URL("/?payment=failed", origin));
      }
    }

    const verifyResult = await skypayVerifyPayment(refToVerify, order.amount).catch(() => ({ ok: false }));
    if (!verifyResult.ok) {
      return NextResponse.redirect(new URL("/?payment=failed", origin));
    }

    const claimed = await db.order.updateMany({
      where: { id: order.id, status: "PENDING" },
      data: {
        status: "PAID",
        gatewayRef: trxId || order.gatewayRef || verifyResult.transactionId || null,
      },
    });
    if (claimed.count > 0) {
      const done = await fulfillOrder(order.id);
      return NextResponse.redirect(
        new URL(done.ok ? "/profile?payment=success" : "/?payment=failed", origin)
      );
    }

    await new Promise((r) => setTimeout(r, 1200));
    const fresh = await db.order.findUnique({ where: { id: order.id } });
    if (fresh?.status === "DELIVERED" && fresh.licenseKey) {
      void sendOrderAlert({ type: "DELIVERED", orderId: fresh.id, productName: fresh.productName, planLabel: fresh.planLabel, amount: fresh.amount, serverNum: fresh.pspServer, key: fresh.licenseKey });
      return NextResponse.redirect(new URL("/profile?payment=success", origin));
    }
    if (fresh?.status === "PAID" && !fresh.licenseKey) {
      void sendOrderAlert({ type: "PENDING", orderId: fresh.id, productName: fresh.productName, planLabel: fresh.planLabel, amount: fresh.amount, reason: "Paid via SkyPay — manual fulfill needed" });
      const done = await fulfillOrder(order.id);
      return NextResponse.redirect(
        new URL(done.ok ? "/profile?payment=success" : "/?payment=failed", origin)
      );
    }
    return NextResponse.redirect(new URL("/?payment=failed", origin));
  }

  if (intentId) {
    const intent = await db.paymentIntent.findUnique({ where: { id: intentId } });
    if (!intent) return NextResponse.redirect(new URL("/wallet?payment=failed", origin));
    if (intent.status === "PAID") {
      if (claimed.count > 0) void sendOrderAlert({ type: "DEPOSIT", orderId: intent.id, productName: "Wallet Deposit", planLabel: "bKash / Nagad", amount: intent.amount });
    return NextResponse.redirect(new URL("/wallet?payment=success", origin));
    }
    if (intent.status !== "PENDING") {
      return NextResponse.redirect(new URL("/wallet?payment=failed", origin));
    }

    const refToVerify = trxId || intent.gatewayRef;
    if (!refToVerify) return NextResponse.redirect(new URL("/wallet?payment=failed", origin));

    // Anti-replay check
    if (trxId) {
      const [usedOrder, usedIntent] = await Promise.all([
        db.order.findFirst({
          where: {
            gatewayRef: trxId,
            status: { in: ["PAID", "DELIVERED"] },
          },
        }),
        db.paymentIntent.findFirst({
          where: {
            gatewayRef: trxId,
            NOT: { id: intent.id },
            status: "PAID",
          },
        }),
      ]);
      if (usedOrder || usedIntent) {
        console.error("REPLAY_PREVENTED: trxId used elsewhere", trxId);
        return NextResponse.redirect(new URL("/wallet?payment=failed", origin));
      }
    }

    const verifyResult = await skypayVerifyPayment(refToVerify, intent.amount).catch(() => ({ ok: false }));
    if (!verifyResult.ok) {
      return NextResponse.redirect(new URL("/wallet?payment=failed", origin));
    }

    const claimed = await db.paymentIntent.updateMany({
      where: { id: intent.id, status: "PENDING" },
      data: {
        status: "PAID",
        gatewayRef: trxId || intent.gatewayRef || verifyResult.transactionId || null,
      },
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
            note: "Wallet deposit (bKash / Nagad)",
          },
        }),
      ]);
    }
    return NextResponse.redirect(new URL("/wallet?payment=success", origin));
  }

  return NextResponse.redirect(new URL("/", origin));
}
