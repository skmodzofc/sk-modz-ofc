import { getConfig, pspReady } from "./config";

function extractKey(obj: unknown): string | null {
  if (!obj) return null;
  if (typeof obj === "string") {
    const t = obj.trim();
    return t.length > 0 ? t : null;
  }
  if (Array.isArray(obj)) {
    for (const item of obj) {
      const found = extractKey(item);
      if (found) return found;
    }
    return null;
  }
  if (typeof obj === "object") {
    const rec = obj as Record<string, unknown>;
    const priority = ["key", "license_key", "licenseKey", "key_value", "code", "keys", "generated_keys", "data", "result"];
    for (const k of priority) {
      if (k in rec) {
        const found = extractKey(rec[k]);
        if (found) return found;
      }
    }
  }
  return null;
}

export async function pspGenerateKey(
  pspProductId: string,
  server: 1 | 2 | 3 | 4 | 5 = 1
): Promise<{ ok: true; key: string } | { ok: false; error: string }> {
  const cfg = await getConfig();
  const p = server === 1 ? "psp" : `psp${server}`;
  const genUrl = (cfg[`${p}_generate_url`] || "").trim();
  const apiKey = (cfg[`${p}_api_key`] || "").trim();
  if (!pspReady(cfg, server) || !genUrl || !apiKey) {
    return { ok: false, error: `Server ${server} is not enabled or configured.` };
  }
  try {
    const isLmSite = genUrl.includes("licensemanager.site") || genUrl.includes("/api/v1/generate.php");
    const isKm = !isLmSite && (genUrl.includes("keymanager.shop") || genUrl.includes("action=generate_key"));
    const isLm = !isLmSite && !isKm && (genUrl.includes("licensemanager.shop") || genUrl.endsWith(".php"));
    const res = await fetch(genUrl, {
      method: "POST",
      headers: isKm || isLm
        ? { "Content-Type": "application/x-www-form-urlencoded", "X-API-Token": apiKey, "User-Agent": "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36", Accept: "application/json" }
        : { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}`, "X-API-Token": apiKey, "User-Agent": "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36", Accept: "application/json" },
      body: isKm
        ? new URLSearchParams({ plan_id: pspProductId, quantity: "1" }).toString()
        : isLm
        ? new URLSearchParams({ product_id: pspProductId, quantity: "1" }).toString()
        : isLmSite
        ? JSON.stringify({ product_id: Number(pspProductId) || pspProductId, quantity: 1 })
        : JSON.stringify({ product_id: pspProductId, quantity: 1, api_key: apiKey }),
      cache: "no-store",
    });
    const text = await res.text();
    let data: Record<string, unknown> | null = null;
    try { data = JSON.parse(text); } catch {}
    const key = data ? extractKey(data) : (res.ok && text.trim().length > 3 ? text.trim() : null);
    if (res.ok && key) return { ok: true, key };
    console.error("PSP_GEN_FAIL", server, res.status, text.slice(0, 300));
    return {
      ok: false,
      error: (typeof data?.message === "string" && data.message) || (typeof data?.error === "string" && data.error) || "The licence server did not return a key.",
    };
  } catch (e) {
    console.error("PSP_GEN_ERR", server, e);
    return { ok: false, error: `Could not reach Server ${server}.` };
  }
}

export async function pspBalance(server: 1 | 2 | 3 | 4 | 5 = 1): Promise<number | null> {
  const cfg = await getConfig();
  const p = server === 1 ? "psp" : `psp${server}`;
  const balUrl = (cfg[`${p}_balance_url`] || "").trim();
  const apiKey = (cfg[`${p}_api_key`] || "").trim();
  if (cfg[`${p}_enabled`] !== "true" || !balUrl || !apiKey) return null;
  try {
    const isLmSite = balUrl.includes("licensemanager.site") || balUrl.includes("/api/v1/balance.php");
    const isKm = !isLmSite && (balUrl.includes("keymanager.shop") || balUrl.includes("action=balance"));
    const isLm = !isLmSite && !isKm && (balUrl.includes("licensemanager.shop") || balUrl.endsWith(".php"));
    const kmUrl = isKm && !balUrl.includes("api_key=")
      ? `${balUrl}${balUrl.includes("?") ? "&" : "?"}api_key=${encodeURIComponent(apiKey)}`
      : balUrl;
    const res = await fetch(
      isKm ? kmUrl : balUrl,
      isLmSite
        ? { method: "GET", headers: { Authorization: `Bearer ${apiKey}`, "User-Agent": "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36", Accept: "application/json" }, cache: "no-store" }
        : isKm || isLm
        ? { method: "GET", headers: { "X-API-Token": apiKey, "User-Agent": "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36", Accept: "application/json" }, cache: "no-store" }
        : {
            method: "POST",
            headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}`, "X-API-Token": apiKey, "User-Agent": "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36", Accept: "application/json" },
            body: JSON.stringify({ api_key: apiKey }),
            cache: "no-store",
          }
    );
    if (!res.ok) console.error("PSP_BAL_FAIL", server, res.status);
    const data = await res.json().catch(() => null);
    const raw = data?.balance ?? data?.credit ?? data?.credits ?? data?.data?.balance ?? data?.data?.credit;
    if (raw === undefined || raw === null || raw === "") return null;
    const bal = Number(raw);
    return Number.isFinite(bal) ? bal : null;
  } catch {
    return null;
  }
}
