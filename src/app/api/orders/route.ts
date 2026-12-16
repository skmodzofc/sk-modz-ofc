import { isPlanCouponEligible } from "@/lib/couponEligibility";
import { NextResponse } from "next/server";
import { licenseGuard } from "@/lib/license";
import { db } from "@/lib/db";
import { sendOrderAlert } from "@/lib/tgAlert";
import { getSessionUser } from "@/lib/auth";
import { fulfillOrder } from "@/lib/fulfill";
import { getConfig, skypayReady } from "@/lib/config";
import { skypayCreatePayment } from "@/lib/skypay";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

export async function POST(req: Request) {
  const blocked = await licenseGuard();
  if (blocked) return blocked;
  const user = await getSessionUser();
  if (!user)
    return NextResponse.json(
      { error: "Please login to continue." },
      { status: 401 }
    );

  const ip = getClientIp(req);
  const limiter = checkRateLimit(`order:${user.id}:${ip}`, 10, 60 * 1000);
  if (!limiter.allowed) {
    return NextResponse.json(
      { error: "Too many purchase requests. Please wait a moment." },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => null);
  const planId = Number(body?.planId);
  const method = String(body?.method ?? "").toUpperCase();
  const couponCode = String(body?.couponCode ?? "").trim().toUpperCase();
  const pspServer = [2, 3, 4, 5].includes(Number(body?.server)) ? Number(body?.server) : 1;

  const plan = await db.plan.findUnique({
    where: { id: planId },
    include: { product: true },
  });
  if (plan?.product?.badge === "OFFLINE")
    return NextResponse.json({ error: "This product is currently offline." }, { status: 400 });
  if (!plan || !plan.available || !plan.product.active)
    return NextResponse.json(
      { error: "This plan is not available." },
      { status: 400 }
    );

  let finalPrice = plan.price;
  let appliedCouponId: number | null = null;

  if (couponCode) {
    if (!isPlanCouponEligible(plan.label)) {
      return NextResponse.json({ error: "Coupons are only valid on 7-day or longer plans." }, { status: 400 });
    }
    const coupon = await db.coupon.findUnique({ where: { code: couponCode } });
    if (!coupon || !coupon.active) {
      return NextResponse.json({ error: "Invalid or inactive coupon code." }, { status: 400 });
    }
    if (coupon.maxUses > 0 && coupon.usedCount >= coupon.maxUses) {
      return NextResponse.json({ error: "This coupon has reached its usage limit." }, { status: 400 });
    }
    const rawDiscount =
      coupon.type === "FIXED"
        ? coupon.value
        : Math.floor((plan.price * coupon.value) / 100);
    finalPrice = Math.max(1, plan.price - rawDiscount);
    appliedCouponId = coupon.id;
  }

  if (method === "WALLET") {
    let order;
    try {
      order = await db.$transaction(async (tx) => {
        // Atomic balance check and deduction to prevent race condition attacks
        const updateResult = await tx.user.updateMany({
          where: {
            id: user.id,
            walletBalance: { gte: finalPrice },
          },
          data: {
            walletBalance: { decrement: finalPrice },
          },
        });
        if (updateResult.count === 0) {
          throw new Error("INSUFFICIENT");
        }
        if (appliedCouponId) {
          await tx.coupon.update({
            where: { id: appliedCouponId },
            data: { usedCount: { increment: 1 } },
          });
        }
        const o = await tx.order.create({
          data: {
            userId: user.id,
            planId: plan.id,
            productName: plan.product.name,
            planLabel: plan.label,
            amount: finalPrice,
            method: "WALLET",
            status: "PAID",
            pspServer,
          },
        });
        await tx.walletTx.create({
          data: {
            userId: user.id,
            type: "EXPENSE",
            amount: finalPrice,
            note: `Purchase: ${plan.product.name} (${plan.label})${couponCode ? ` [${couponCode}]` : ""}`,
          },
        });
        return o;
      });
    } catch {
      return NextResponse.json(
        { error: "Insufficient wallet balance. Please add money first." },
        { status: 400 }
      );
    }

    const done = await fulfillOrder(order.id);
    if (!done.ok) {
      await db.$transaction([
        db.user.update({
          where: { id: user.id },
          data: { walletBalance: { increment: finalPrice } },
        }),
        db.walletTx.create({
          data: {
            userId: user.id,
            type: "DEPOSIT",
            amount: finalPrice,
            note: `Refund: ${plan.product.name} (${plan.label})`,
          },
        }),
        db.order.update({
          where: { id: order.id },
          data: { status: "FAILED" },
        }),
      ]);
      return NextResponse.json(
        { error: `${done.error} Your wallet has been refunded.` },
        { status: 409 }
      );
    }

    const freshUser = await db.user.findUnique({
      where: { id: user.id },
      select: { walletBalance: true },
    });

    return NextResponse.json({
      orderId: order.id,
      licenseKey: done.key,
      balance: freshUser?.walletBalance ?? 0,
    });
  }

  if (method === "GATEWAY") {
    const cfg = await getConfig();
    if (!skypayReady(cfg))
      return NextResponse.json(
        {
          error:
            "Online payment is not active yet. Please pay with your wallet balance.",
        },
        { status: 503 }
      );

    if (appliedCouponId) {
      await db.coupon.update({
        where: { id: appliedCouponId },
        data: { usedCount: { increment: 1 } },
      });
    }

    const order = await db.order.create({
      data: {
        userId: user.id,
        planId: plan.id,
        productName: plan.product.name,
        planLabel: plan.label,
        amount: finalPrice,
        method: "GATEWAY",
        status: "PENDING",
      pspServer,
      },
    });

    const hdrHost = req.headers.get("x-forwarded-host") || req.headers.get("host");
  const origin =
    hdrHost && !hdrHost.includes("localhost") && !hdrHost.startsWith("127.")
      ? `${req.headers.get("x-forwarded-proto") || "https"}://${hdrHost}`
      : (process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin);
    const pay = await skypayCreatePayment({
      amount: finalPrice,
      orderRef: `order-${order.id}`,
      successUrl: `${origin}/api/payments/skypay/return?orderId=${order.id}`,
      cancelUrl: `${origin}/?payment=cancelled`,
      webhookUrl: `${origin}/api/payments/skypay/webhook`,
    });
    if (!pay.ok) {
      await db.order.update({
        where: { id: order.id },
        data: { status: "FAILED" },
      });
      void sendOrderAlert({ type: "FAILED", orderId: order.id, productName: plan.product.name, planLabel: plan.label, amount: finalPrice, customerEmail: user.email, reason: pay.error });
      return NextResponse.json({ error: pay.error }, { status: 502 });
    }
    await db.order.update({
      where: { id: order.id },
      data: { gatewayRef: pay.ref },
    });
    void sendOrderAlert({ type: "PENDING", orderId: order.id, productName: plan.product.name, planLabel: plan.label, amount: finalPrice, customerEmail: user.email, reason: "Awaiting SkyPay payment" });
    return NextResponse.json({ paymentUrl: pay.paymentUrl });
  }

  return NextResponse.json(
    { error: "Unknown payment method." },
    { status: 400 }
  );
}
