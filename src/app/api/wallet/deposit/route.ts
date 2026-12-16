import { NextResponse } from "next/server";
import { licenseGuard } from "@/lib/license";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { getConfig, skypayReady } from "@/lib/config";
import { skypayCreatePayment } from "@/lib/skypay";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

/** Start a wallet deposit through the gateway (SkyPayBD hosted checkout). */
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
  const limiter = checkRateLimit(`deposit:${user.id}:${ip}`, 10, 5 * 60 * 1000);
  if (!limiter.allowed) {
    return NextResponse.json(
      { error: "Too many deposit requests. Please wait a few minutes." },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => null);
  const amount = Number(body?.amount);
  if (!Number.isInteger(amount) || amount < 10 || amount > 100000)
    return NextResponse.json(
      { error: "Enter an amount between ৳10 and ৳100,000." },
      { status: 400 }
    );

  const cfg = await getConfig();
  if (!skypayReady(cfg))
    return NextResponse.json(
      {
        error:
          "Online payment is not active yet. Manual deposit: send to the Binance ID shown below and message the admin with your transaction ID.",
      },
      { status: 503 }
    );

  const intent = await db.paymentIntent.create({
    data: { userId: user.id, kind: "DEPOSIT", amount },
  });

  const hdrHost = req.headers.get("x-forwarded-host") || req.headers.get("host");
  const origin =
    hdrHost && !hdrHost.includes("localhost") && !hdrHost.startsWith("127.")
      ? `${req.headers.get("x-forwarded-proto") || "https"}://${hdrHost}`
      : (process.env.NEXT_PUBLIC_SITE_URL || new URL(req.url).origin);
  const pay = await skypayCreatePayment({
    amount,
    orderRef: `deposit-${intent.id}`,
    successUrl: `${origin}/api/payments/skypay/return?intentId=${intent.id}`,
    cancelUrl: `${origin}/wallet?payment=cancelled`,
    webhookUrl: `${origin}/api/payments/skypay/webhook`,
  });
  if (!pay.ok) {
    await db.paymentIntent.update({
      where: { id: intent.id },
      data: { status: "FAILED" },
    });
    return NextResponse.json({ error: pay.error }, { status: 502 });
  }
  await db.paymentIntent.update({
    where: { id: intent.id },
    data: { gatewayRef: pay.ref },
  });
  return NextResponse.json({ paymentUrl: pay.paymentUrl });
}
