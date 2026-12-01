import { NextResponse } from "next/server";
import { licenseGuard } from "@/lib/license";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

/**
 * Verify a licence key against this shop's own sales records for the
 * selected product. Only keys this shop actually sold are accepted —
 * unofficial or 3rd-party keys are rejected, exactly as the page states.
 * The vendor-side unbind itself is performed by the vendor's system; the
 * request is logged so the owner can see every reset.
 */
export async function POST(req: Request) {
  const blocked = await licenseGuard();
  if (blocked) return blocked;

  const ip = getClientIp(req);
  const limiter = checkRateLimit(`reset:${ip}`, 10, 60 * 1000);
  if (!limiter.allowed) {
    return NextResponse.json(
      { error: "Too many key reset attempts. Please wait 1 minute." },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => null);
  const productId = Number(body?.productId);
  const key = String(body?.key ?? "").trim();
  if (!productId || key.length < 4)
    return NextResponse.json(
      { error: "Select a product and enter your license key." },
      { status: 400 }
    );

  const product = await db.product.findUnique({ where: { id: productId } });
  if (!product || !product.supportsReset)
    return NextResponse.json(
      { error: "This product does not support key reset." },
      { status: 400 }
    );

  const sold = await db.licenseKey.findFirst({
    where: { keyValue: key, productName: product.name },
  });
  const fromStock = sold
    ? null
    : await db.stockKey.findFirst({
        where: {
          value: key,
          status: "SOLD",
          plan: { productId: product.id },
        },
      });

  if (!sold && !fromStock)
    return NextResponse.json(
      {
        error:
          "This key was not found in our records. Unofficial or 3rd-party keys are automatically rejected.",
      },
      { status: 404 }
    );

  const user = await getSessionUser();
  await db.keyReset.create({
    data: { productId: product.id, keyValue: key, userId: user?.id ?? null },
  });

  return NextResponse.json({ ok: true });
}
