import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";
import { getConfig, clearConfigCache } from "@/lib/config";
import { pspBalance } from "@/lib/psp";

const MASK = "••••••••";
const SECRET_KEYS = [
  "skypay_api_key",
  "psp_api_key",
  "psp2_api_key",
  "psp3_api_key",
  "psp4_api_key",
  "psp5_api_key",
  "google_client_secret",
  "gemini_api_key",
  "temp_mail_gmail_pass",
  "temp_mail_tg_token",
];
const EDITABLE = [
  "psp3_api_key",
  "psp3_generate_url",
  "psp3_balance_url",
  "psp3_enabled",
  "psp4_api_key", "psp4_generate_url", "psp4_balance_url", "psp4_enabled",
  "psp5_api_key", "psp5_generate_url", "psp5_balance_url", "psp5_enabled",
  "psp2_api_key",
  "psp2_generate_url",
  "psp2_balance_url",
  "psp2_enabled",
  "banner_image",
  "banner_link",
  "banner_image_2",
  "banner_link_2",
  "binance_id",
  "skypay_enabled",
  "skypay_api_key",
  "skypay_base_url",
  "psp_enabled",
  "psp_balance_url",
  "psp_generate_url",
  "psp_api_key",
  "google_enabled",
  "google_client_id",
  "google_client_secret",
  "checkout_notice_enabled",
  "checkout_notice_title",
  "checkout_notice_body",
  "ai_support_enabled",
  "gemini_api_key",
  "ai_support_prompt",
  "ai_support_voice", "temp_mail_gmail_user", "temp_mail_gmail_pass", "temp_mail_tg_token",
  "temp_mail_gmail_user",
  "temp_mail_gmail_pass",
  "temp_mail_tg_token",
];

export async function GET() {
  const gate = await requireAdmin("settings");
  if ("error" in gate) return gate.error;

  const cfg = await getConfig();
  const extra = await db.setting.findMany({ where: { key: { in: ["checkout_notice_enabled", "checkout_notice_title", "checkout_notice_body", "ai_support_enabled", "gemini_api_key", "ai_support_prompt", "ai_support_voice"] } } });
  for (const r of extra) (cfg as Record<string, string>)[r.key] = r.value;
  const settings: Record<string, string> = {};
  for (const k of EDITABLE) {
    const val = (cfg[k] ?? "").trim();
    if (SECRET_KEYS.includes(k) && val.length > 0) {
      settings[k] = MASK;
    } else {
      settings[k] = val;
    }
  }
  return NextResponse.json({ settings });
}

export async function PUT(req: Request) {
  const gate = await requireAdmin("settings");
  if ("error" in gate) return gate.error;

  const body = await req.json().catch(() => null);
  const incoming: Record<string, string> = body?.settings ?? {};
  const ops = [];
  for (const k of EDITABLE) {
    if (!(k in incoming)) continue;
    const value = String(incoming[k] ?? "").trim();
    // If it's a secret key and submitted as masked, do not overwrite the existing key
    if (SECRET_KEYS.includes(k) && (value === MASK || value.startsWith("••••"))) {
      continue;
    }
    ops.push(
      db.setting.upsert({
        where: { key: k },
        update: { value },
        create: { key: k, value },
      })
    );
  }
  await db.$transaction(ops);
  clearConfigCache();
  return NextResponse.json({ ok: true });
}

export async function POST(req: Request) {
  const gate = await requireAdmin("settings");
  if ("error" in gate) return gate.error;
  const body = await req.json().catch(() => ({}));
  if (body?.all) {
    const [b1, b2, b3, b4, b5] = await Promise.all([pspBalance(1), pspBalance(2), pspBalance(3), pspBalance(4), pspBalance(5)]);
    return NextResponse.json({ balances: { 1: b1, 2: b2, 3: b3, 4: b4, 5: b5 } });
  }
  const srv = ([2, 3, 4, 5].includes(Number(body?.server)) ? Number(body.server) : 1) as 1 | 2 | 3 | 4 | 5;
  const balance = await pspBalance(srv);
  return NextResponse.json({ balance, server: srv });
}
