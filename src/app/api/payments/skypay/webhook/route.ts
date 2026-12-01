import { NextResponse } from "next/server";
import { confirmGatewayRef, confirmByLocalRef } from "@/lib/confirm";

/**
 * SkyPayBD webhook receiver. SkyPay posts the payment result here; we verify
 * server-to-server before applying anything, so a forged post cannot credit
 * an order. Always answers 200 once the payload is understood.
 */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ ok: false }, { status: 400 });

  const ref =
    body.transaction_id || body.payment_id || body.trx_id || body.id;
  const localRef = body.metadata?.ref || body.ref;

  if (typeof ref === "string" && ref.length > 0) {
    await confirmGatewayRef(ref).catch(() => false);
  } else if (typeof localRef === "string") {
    await confirmByLocalRef(localRef).catch(() => false);
  }

  return NextResponse.json({ ok: true });
}
