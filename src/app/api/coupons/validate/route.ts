import { isPlanCouponEligible } from "@/lib/couponEligibility";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const limiter = checkRateLimit(`coupon:${ip}`, 15, 60 * 1000);
  if (!limiter.allowed) {
    return NextResponse.json(
      { error: "Too many coupon validation requests. Please wait a moment." },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => null);
  const code = String(body?.code ?? "").trim().toUpperCase();
  const planId = Number(body?.planId);

  if (!code) {
    return NextResponse.json({ error: "Please enter a coupon code." }, { status: 400 });
  }
  const plan = await db.plan.findUnique({ where: { id: planId } });
  if (!plan) {
    return NextResponse.json({ error: "Plan not found." }, { status: 404 });
  }
  if (!isPlanCouponEligible(plan.label)) {
    return NextResponse.json({ error: "Coupons are only valid on 7-day or longer plans." }, { status: 400 });
  }

  const coupon = await db.coupon.findUnique({ where: { code } });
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
  const finalPrice = Math.max(1, plan.price - rawDiscount);
  const discount = plan.price - finalPrice;

  return NextResponse.json({
    code: coupon.code,
    type: coupon.type,
    value: coupon.value,
    discount,
    finalPrice,
  });
}
