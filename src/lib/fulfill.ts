import { markPortalOutOfStock } from "./pspStock";
import crypto from "node:crypto";
import { db } from "./db";
import { pspGenerateKey } from "./psp";

type FulfillResult = { ok: true; key: string } | { ok: false; error: string };

/**
 * Deliver the licence key for a PAID order.
 * Source depends on the plan: the owner's own stock keys, or a key generated
 * live from the PSP server. Safe to call twice — a delivered order returns
 * its existing key.
 */
export async function fulfillOrder(orderId: number): Promise<FulfillResult> {
  const order = await db.order.findUnique({
    where: { id: orderId },
    include: { plan: true },
  });
  if (!order) return { ok: false, error: "Order not found." };
  const existingLic = await db.licenseKey.findUnique({ where: { orderId: order.id } });
  if (existingLic) {
    await db.order.update({ where: { id: order.id }, data: { status: "DELIVERED", licenseKey: existingLic.keyValue } });
    return { ok: true, key: existingLic.keyValue };
  }
  if (order.status === "DELIVERED" && order.licenseKey)
    return { ok: true, key: order.licenseKey };

  let key: string | null = null;

  const hasAnyPsp =
    order.plan.delivery === "PSP" || order.plan.delivery === "PSP2" || order.plan.delivery === "PSP3" || order.plan.delivery === "PSP4" || order.plan.delivery === "PSP5" ||
    Boolean(order.plan.pspProductId || (order.plan as any).pspProductId2 || (order.plan as any).pspProductId3 || (order.plan as any).pspProductId4 || (order.plan as any).pspProductId5);

  if (hasAnyPsp && order.plan.delivery !== "TEMPMAIL") {
    const srv: 1 | 2 | 3 | 4 | 5 =
      order.plan.delivery === "PSP4" ? 4 : order.plan.delivery === "PSP5" ? 5 : order.plan.delivery === "PSP2" ? 2 : order.plan.delivery === "PSP3" ? 3
          : (order as any).pspServer === 2
            ? 2
            : (order as any).pspServer === 3
              ? 3
              : (order.plan.pspProductId ? 1 : (order.plan as any).pspProductId2 ? 2 : (order.plan as any).pspProductId3 ? 3 : 1);
    const pidMap: Record<1 | 2 | 3 | 4 | 5, string | null | undefined> = {
      1: order.plan.pspProductId,
      2: (order.plan as any).pspProductId2,
      3: (order.plan as any).pspProductId3,
      4: (order.plan as any).pspProductId4,
      5: (order.plan as any).pspProductId5,
    };
    const tryOrder: (1 | 2 | 3 | 4 | 5)[] = [srv, ...(([1, 2, 3, 4, 5] as const).filter((x) => x !== srv))];
    const candidates = tryOrder.filter((s) => Boolean(pidMap[s]));
    if (!candidates.length) return { ok: false, error: `This plan is not linked to Server ${srv}.` };
    let lastErr: { ok: false; error: string } = { ok: false, error: "Key generation failed." };
    let usedSrv: 1 | 2 | 3 | 4 | 5 = srv;
    for (const s of candidates) {
      const gen = await pspGenerateKey(String(pidMap[s]), s);
      if (gen.ok) {
        key = gen.key;
        usedSrv = s;
        break;
      }
      lastErr = gen;
      if (/stock out|out of stock/i.test(gen.error || "")) markPortalOutOfStock(s, String(pidMap[s]));
    }
    if (!key) return lastErr;
    if (usedSrv !== (order as any).pspServer) {
      await db.order.update({ where: { id: order.id }, data: { pspServer: usedSrv } as any }).catch(() => null);
    }
  } else if (order.plan.delivery === "TEMPMAIL") {
    const rows = await db.tempMailBackup.findMany({ orderBy: { createdAt: "asc" } });
    const pick = rows.find((r: any) => r.sellable === true && r.sold !== true);
    if (!pick) return { ok: false, error: "Temp Mail stock is currently empty." };
    await db.tempMailBackup.update({
      where: { id: pick.id },
      data: { sellable: false, sold: true } as any,
    });
    const secret = process.env.JWT_SECRET || process.env.GMAIL_APP_PASSWORD || "sk_mail_id_2026";
    const accessId = (pick as any).accessId || ("SK" + crypto.createHmac("sha256", secret).update(pick.address.toLowerCase()).digest("hex").toUpperCase().slice(0, 14));
    key = `https://skmodz.com/temp-mail?id=${accessId}`;
  } else {
    // Claim one stock key atomically (retry a few times under races).
    for (let attempt = 0; attempt < 3 && !key; attempt++) {
      const stock = await db.stockKey.findFirst({
        where: { planId: order.planId, status: "AVAILABLE" },
        orderBy: { id: "asc" },
      });
      if (!stock) break;
      const claimed = await db.stockKey.updateMany({
        where: { id: stock.id, status: "AVAILABLE" },
        data: { status: "SOLD", orderId: order.id },
      });
      if (claimed.count > 0) key = stock.value;
    }
    if (!key)
      return { ok: false, error: "This plan is out of stock right now." };
  }

  await db.$transaction([
    db.order.update({
      where: { id: order.id },
      data: { status: "DELIVERED", licenseKey: key },
    }),
    db.licenseKey.create({
      data: {
        userId: order.userId,
        orderId: order.id,
        productName: order.productName,
        planLabel: order.planLabel,
        keyValue: key,
      },
    }),
  ]);
  return { ok: true, key };
}
