import { db } from "@/lib/db";

export type OrderAlertPayload = {
  type: "DELIVERED" | "PENDING" | "FAILED" | "DEPOSIT";
  orderId: number;
  productName: string;
  planLabel: string;
  amount: number;
  customerEmail?: string | null;
  serverNum?: number | null;
  key?: string | null;
  reason?: string | null;
};

function escHtml(v: string) {
  return v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export async function sendOrderAlert(p: OrderAlertPayload) {
  try {
    const rows = await db.setting.findMany({
      where: { key: { in: ["tg_alert_bot_token", "tg_alert_chat_id"] } },
    });
    const m = Object.fromEntries(rows.map((r: { key: string; value: string }) => [r.key, r.value]));
    const token = (m.tg_alert_bot_token || "").trim();
    const chatId = (m.tg_alert_chat_id || "").trim();
    if (!token || !chatId) return;

    const icon =
      p.type === "DELIVERED"
        ? "✅ <b>NEW SALE DELIVERED</b>"
        : p.type === "PENDING"
          ? "⏳ <b>ORDER PENDING</b>"
          : p.type === "DEPOSIT"
            ? "💰 <b>WALLET DEPOSIT</b>"
            : "❌ <b>ORDER FAILED</b>";

    const lines = [
      icon,
      `🆔 <b>Delivery ID:</b> <code>#${100000 + p.orderId}</code>`,
      `📦 <b>Product:</b> ${escHtml(p.productName)} (${escHtml(p.planLabel)})`,
      `💵 <b>Amount:</b> ৳${p.amount}`,
    ];
    if (p.customerEmail) lines.push(`👤 <b>Customer:</b> ${escHtml(p.customerEmail)}`);
    if (p.serverNum) lines.push(`⚡ <b>Server:</b> Server ${p.serverNum}`);
    if (p.key) lines.push(`🔑 <b>Key:</b> <code>${escHtml(p.key)}</code>`);
    if (p.reason) lines.push(`📝 <b>Note:</b> ${escHtml(p.reason)}`);

    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join("\n"),
        parse_mode: "HTML",
      }),
      signal: AbortSignal.timeout(5000),
    });
  } catch {}
}
