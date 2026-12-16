import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

export const dynamic = "force-dynamic";

type CfgCache = { data: Record<string, string>; exp: number };
type ProdCache = { data: unknown[]; exp: number };
let cfgCache: CfgCache | null = null;
let prodCache: ProdCache | null = null;
const userCtxCache = new Map<number, { ctx: string; exp: number }>();

async function withRetry<T>(fn: () => Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch {
    await new Promise((r) => setTimeout(r, 350));
    return await fn();
  }
}

async function loadCfg() {
  if (cfgCache && cfgCache.exp > Date.now()) return cfgCache.data;
  const rows = await withRetry(() =>
    db.setting.findMany({
      where: {
        key: {
          in: [
            "ai_support_enabled",
            "gemini_api_key",
            "ai_support_prompt",
            "site_name",
            "binance_id",
            "checkout_notice_body",
          ],
        },
      },
    })
  );
  const data = Object.fromEntries(rows.map((r) => [r.key, r.value]));
  cfgCache = { data, exp: Date.now() + 45000 };
  return data;
}

async function loadProducts() {
  if (prodCache && prodCache.exp > Date.now()) return prodCache.data;
  const products = await withRetry(() =>
    db.product.findMany({
      where: { active: true },
      select: {
        name: true,
        category: true,
        plans: { where: { available: true }, select: { label: true, price: true } },
      },
    })
  );
  prodCache = { data: products, exp: Date.now() + 60000 };
  return products;
}

export async function GET() {
  try {
    const cfg = await loadCfg();
    return NextResponse.json({
      enabled: cfg.ai_support_enabled === "true" && Boolean(cfg.gemini_api_key?.trim()),
    });
  } catch {
    return NextResponse.json({ enabled: true });
  }
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const limiter = checkRateLimit(`chat:${ip}`, 15, 60 * 1000);
    if (!limiter.allowed) {
      return NextResponse.json(
        { error: "You are sending messages too quickly. Please wait a moment." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    const message = String(body?.message ?? "").trim();
    const rawHistory = Array.isArray(body?.history) ? body.history.slice(-4) : [];
    if (!message || message.length > 1000) {
      return NextResponse.json({ error: "Invalid message." }, { status: 400 });
    }

    const [cfg, products, user] = await Promise.all([
      loadCfg(),
      loadProducts().catch(() => []),
      withRetry(() => getSessionUser()).catch(() => null),
    ]);

    if (cfg.ai_support_enabled !== "true" || !cfg.gemini_api_key?.trim()) {
      return NextResponse.json({ error: "AI Support is currently offline." }, { status: 503 });
    }

    let userContext =
      "Customer is NOT logged in (Guest). Ask them to log in if they need order or transaction help.";

    if (user) {
      const hit = userCtxCache.get(user.id);
      if (hit && hit.exp > Date.now()) {
        userContext = hit.ctx;
      } else {
        const [orders, txs] = await withRetry(() =>
          Promise.all([
            db.order.findMany({
              where: { userId: user.id },
              orderBy: { createdAt: "desc" },
              take: 6,
              select: { id: true, productName: true, planLabel: true, amount: true, status: true, licenseKey: true },
            }),
            db.walletTx.findMany({
              where: { userId: user.id },
              orderBy: { createdAt: "desc" },
              take: 5,
              select: { type: true, amount: true, note: true },
            }),
          ])
        ).catch(() => [[], []] as [unknown[], unknown[]]);

        userContext = JSON.stringify({
          name: user.name,
          email: user.email,
          walletBalanceBDT: user.walletBalance,
          recentOrders: orders,
          recentWalletTransactions: txs,
        });
        userCtxCache.set(user.id, { ctx: userContext, exp: Date.now() + 20000 });
      }
    }

    const systemInstruction = `You are the official AI Customer Support Assistant for "${cfg.site_name || "SK MODZ OFC"}".
Rules:
1. Reply in the EXACT same language the customer uses (Bengali, Banglish, or English). Keep answers short, helpful, polite, and easy to understand.
2. NEVER reveal source code, internal file paths, database schemas, API keys, or any other customer's data.
3. Help with: buying panels/keys, bKash/Nagad/Binance deposits (Binance ID: ${cfg.binance_id || "see Add Money page"}), coupon codes at checkout, checking the logged-in customer's order status/license keys, and key reset (/reset-key).
4. If an order is PENDING or PAID without a key after payment, reassure the customer and tell them to wait a moment or contact Admin from the community links in the footer with their Order ID.
5. Store Rules: ${cfg.checkout_notice_body || "All keys are verified and delivered instantly."}
6. Extra Admin Instructions: ${cfg.ai_support_prompt || "Be friendly and direct."}

Available Products & Plans: ${JSON.stringify(products)}
Current Customer Data: ${userContext}`;

    const contents = [
      ...rawHistory
        .filter((h: { text?: string }) => typeof h?.text === "string" && h.text.trim())
        .map((h: { role?: string; text?: string }) => ({
          role: h.role === "model" ? "model" : "user",
          parts: [{ text: String(h.text) }],
        })),
      { role: "user", parts: [{ text: message }] },
    ];

    const apiKey = cfg.gemini_api_key.trim();
    const models = ["gemini-3.1-flash-lite","gemini-3.1-flash-lite-preview","gemini-flash-lite-latest"];
    let replyText: string | null = null;
    let lastErr = "AI could not respond right now.";

    for (const model of models) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            signal: AbortSignal.timeout(9000),
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemInstruction }] },
              contents,
              generationConfig: { maxOutputTokens: 350, temperature: 0.4 },
            }),
          }
        );
        const data = await res.json().catch(() => null);
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (res.ok && text) {
          replyText = text;
          break;
        }
        lastErr = data?.error?.message || lastErr;
      } catch (err) {
        lastErr = err instanceof Error ? err.message : lastErr;
      }
    }

    if (!replyText) {
      return NextResponse.json({ error: lastErr }, { status: 502 });
    }
    return NextResponse.json({ reply: replyText });
  } catch (e) {
    console.error("AI_CHAT_ERR:", e);
    return NextResponse.json({ error: "Server busy, please try again." }, { status: 500 });
  }
}
