import { getConfig, skypayReady } from "./config";

type CreateResult =
  | { ok: true; paymentUrl: string; ref: string }
  | { ok: false; error: string };

function resolveBase(raw: string) {
  const clean = raw.replace(/\/+$/, "");
  if (clean === "https://skypaybd.top" || clean === "http://skypaybd.top") {
    return "https://core.skypaybd.top";
  }
  return clean;
}

export async function skypayCreatePayment(opts: {
  amount: number;
  orderRef: string;
  successUrl: string;
  cancelUrl: string;
  webhookUrl: string;
}): Promise<CreateResult> {
  const cfg = await getConfig();
  if (!skypayReady(cfg))
    return { ok: false, error: "Online payment is not active yet." };
  const base = resolveBase(cfg.skypay_base_url);
  try {
    const res = await fetch(`${base}/api/payment/create`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "BRAND-KEY": cfg.skypay_api_key,
      },
      body: JSON.stringify({
        amount: opts.amount,
        success_url: opts.successUrl,
        cancel_url: opts.cancelUrl,
        webhook_url: opts.webhookUrl,
        meta_data: { ref: opts.orderRef },
      }),
    });
    const data = await res.json().catch(() => null);
    const url =
      data?.payment_url ||
      data?.url ||
      data?.checkout_url ||
      data?.data?.payment_url ||
      data?.data?.url ||
      data?.data?.checkout_url;
    const ref =
      data?.transaction_id ||
      data?.payment_id ||
      data?.id ||
      data?.data?.transaction_id ||
      data?.data?.payment_id ||
      opts.orderRef;
    if (res.ok && typeof url === "string" && url.length > 0)
      return { ok: true, paymentUrl: url, ref: String(ref) };
    return { ok: false, error: data?.message || "Payment gateway error." };
  } catch {
    return { ok: false, error: "Could not reach the payment gateway." };
  }
}

export type SkyPayVerifyResult = {
  ok: boolean;
  amount?: number;
  transactionId?: string;
  metaRef?: string;
};

export async function skypayVerifyPayment(
  ref: string,
  expectedAmount?: number
): Promise<SkyPayVerifyResult> {
  const cfg = await getConfig();
  if (!skypayReady(cfg)) return { ok: false };
  const base = resolveBase(cfg.skypay_base_url);
  try {
    const res = await fetch(`${base}/api/payment/verify`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "BRAND-KEY": cfg.skypay_api_key,
      },
      body: JSON.stringify({ transaction_id: ref }),
    });
    const data = await res.json().catch(() => null);
    const candidates = [
      data?.data?.status,
      data?.payment_status,
      data?.transaction_status,
      data?.data?.payment_status,
      typeof data?.status === "string" ? data.status : "",
    ]
      .filter((v) => typeof v === "string" && v.trim() !== "")
      .map((v) => String(v).trim().toLowerCase());

    const isPaid = candidates.some((s) =>
      ["completed", "complete", "paid", "success", "successful"].includes(s)
    );
    if (!isPaid) {
      console.error("SKYPAY_VERIFY_RAW:", res.status, JSON.stringify(data));
      return { ok: false };
    }

    const rawAmt = data?.data?.amount ?? data?.amount ?? data?.data?.total_amount ?? data?.total_amount;
    const paidAmount = rawAmt !== undefined && rawAmt !== null ? Number(rawAmt) : undefined;

    if (expectedAmount !== undefined && paidAmount !== undefined && !Number.isNaN(paidAmount) && paidAmount > 0) {
      if (paidAmount < expectedAmount) {
        console.error("SKYPAY_VERIFY_AMOUNT_MISMATCH:", { paidAmount, expectedAmount, ref });
        return { ok: false, amount: paidAmount };
      }
    }

    const trxId = String(data?.data?.transaction_id || data?.transaction_id || data?.id || ref);
    const metaRef = data?.data?.meta_data?.ref || data?.meta_data?.ref || data?.data?.metadata?.ref || data?.metadata?.ref;

    return {
      ok: true,
      amount: paidAmount,
      transactionId: trxId,
      metaRef: typeof metaRef === "string" ? metaRef : undefined,
    };
  } catch (e) {
    console.error("SKYPAY_VERIFY_ERR:", e);
    return { ok: false };
  }
}
