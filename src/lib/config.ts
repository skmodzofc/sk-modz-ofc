import { db } from "./db";

let cachedCfg: { data: Record<string, string>; exp: number } | null = null;

export function clearConfigCache() {
  cachedCfg = null;
}

export async function getConfig(): Promise<Record<string, string>> {
  const now = Date.now();
  if (cachedCfg && cachedCfg.exp > now) return cachedCfg.data;

  const rows = await db.setting.findMany();
  const s = Object.fromEntries(rows.map((r) => [r.key, r.value]));
  const data: Record<string, string> = {
    ...s,
    site_name: s.site_name || "SK MODZ OFC",
    banner_image: s.banner_image || "",
    banner_link: s.banner_link || "",
    binance_id: s.binance_id || "",
    skypay_enabled: s.skypay_enabled || (process.env.SKYPAY_API_KEY ? "true" : "false"),
    skypay_api_key: s.skypay_api_key || process.env.SKYPAY_API_KEY || "",
    skypay_base_url:
      s.skypay_base_url || process.env.SKYPAY_BASE_URL || "https://core.skypaybd.top",
    psp_enabled: s.psp_enabled || (process.env.PSP_GENERATE_URL ? "true" : "false"),
    psp_balance_url: s.psp_balance_url || process.env.PSP_BALANCE_URL || "",
    psp_generate_url: s.psp_generate_url || process.env.PSP_GENERATE_URL || "",
    psp_api_key: s.psp_api_key || process.env.PSP_API_KEY || "",
    google_enabled: s.google_enabled || (process.env.GOOGLE_CLIENT_ID ? "true" : "false"),
    google_client_id: s.google_client_id || process.env.GOOGLE_CLIENT_ID || "",
    google_client_secret:
      s.google_client_secret || process.env.GOOGLE_CLIENT_SECRET || "",
  };
  cachedCfg = { data, exp: now + 20000 };
  return data;
}

export function googleReady(cfg: Record<string, string>): boolean {
  return (
    cfg.google_enabled === "true" &&
    cfg.google_client_id.length > 0 &&
    cfg.google_client_secret.length > 0
  );
}

export function skypayReady(cfg: Record<string, string>): boolean {
  return cfg.skypay_enabled === "true" && cfg.skypay_api_key.length > 0;
}

export function pspReady(cfg: Record<string, string>, server: 1 | 2 | 3 = 1): boolean {
  const p = server === 1 ? "psp" : server === 2 ? "psp2" : "psp3";
  return (
    cfg[`${p}_enabled`] === "true" &&
    (cfg[`${p}_generate_url`] || "").trim().length > 0 &&
    (cfg[`${p}_api_key`] || "").trim().length > 0
  );
}
