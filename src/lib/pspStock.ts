import { getConfig, pspReady } from "./config";

const oosCache = new Map<string, number>();
let catCache: { ts: number; map: Map<string, number> } = { ts: 0, map: new Map() };

export function markPortalOutOfStock(srv: 1 | 2 | 3 | 4 | 5, pid: string, ttlMs = 5 * 60 * 1000) {
  oosCache.set(`${srv}:${pid}`, Date.now() + ttlMs);
}

export function isMarkedOutOfStock(srv: 1 | 2 | 3 | 4 | 5, pid: string): boolean {
  const exp = oosCache.get(`${srv}:${pid}`);
  if (!exp) return false;
  if (Date.now() > exp) { oosCache.delete(`${srv}:${pid}`); return false; }
  return true;
}

async function fetchOnePortalStock(srv: 1 | 2 | 3 | 4 | 5, cfg: Record<string, string>, map: Map<string, number>) {
  if (srv > 1 && !pspReady(cfg, srv)) return;
  const p = srv === 1 ? "psp" : `psp${srv}`;
  const apiKey = (cfg[`${p}_api_key`] || "").trim();
  const base = (cfg[`${p}_generate_url`] || cfg[`${p}_balance_url`] || "").trim();
  if (!apiKey || !base) return;
  try {
    const u = new URL(base);
    if (base.includes("licensemanager.site") || base.includes("/api/v1/")) {
      const res = await fetch(`${u.origin}/api/v1/catalog.php`, {
        headers: { Authorization: `Bearer ${apiKey}`, "User-Agent": "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36", Accept: "application/json" },
        signal: AbortSignal.timeout(2500),
        cache: "no-store",
      });
      const d = await res.json().catch(() => null);
      for (const g of d?.data?.groups || []) {
        for (const item of g?.products || []) {
          const id = String(item?.id ?? "").trim();
          if (!id) continue;
          const cnt = item?.in_stock === false ? 0 : item?.stock_count !== undefined ? Number(item.stock_count) : item?.stock !== undefined ? Number(item.stock) : -1;
          if (cnt >= 0) map.set(`${srv}:${id}`, cnt);
        }
      }
    } else if (!base.includes("keymanager.shop")) {
      const dir = u.pathname.replace(/\/[^/]*$/, "");
      const res = await fetch(`${u.origin}${dir}/products.php`, {
        headers: { "X-API-Token": apiKey, "User-Agent": "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36", Accept: "application/json" },
        signal: AbortSignal.timeout(2500),
        cache: "no-store",
      });
      const d = await res.json().catch(() => null);
      const arr = Array.isArray(d) ? d : d?.products || d?.data || [];
      for (const item of arr) {
        const id = String(item?.id ?? item?.product_id ?? "").trim();
        if (!id) continue;
        const cnt = item?.in_stock === false ? 0 : item?.stock_count !== undefined ? Number(item.stock_count) : item?.stock !== undefined ? Number(item.stock) : -1;
        if (cnt >= 0) map.set(`${srv}:${id}`, cnt);
      }
    }
  } catch {}
}

export async function getPortalStockMap() {
  if (Date.now() - catCache.ts < 60000) return catCache.map;
  const cfg = await getConfig();
  const map = new Map<string, number>();
  await Promise.all([
    fetchOnePortalStock(1, cfg, map),
    fetchOnePortalStock(2, cfg, map),
    fetchOnePortalStock(3, cfg, map),
    fetchOnePortalStock(4, cfg, map),
    fetchOnePortalStock(5, cfg, map),
  ]);
  catCache = { ts: Date.now(), map };
  return map;
}

export function isPlanInStockOnPortals(
  pl: { delivery: string; pspProductId?: string | null; pspProductId2?: string | null; pspProductId3?: string | null; pspProductId4?: string | null; pspProductId5?: string | null },
  cfg: Record<string, string>,
  stockMap: Map<string, number>
): boolean {
  const entries: Array<[1 | 2 | 3 | 4 | 5, string]> = [];
  if (pl.pspProductId) entries.push([1, String(pl.pspProductId)]);
  if (pl.pspProductId2) entries.push([2, String(pl.pspProductId2)]);
  if (pl.pspProductId3) entries.push([3, String(pl.pspProductId3)]);
  if (pl.pspProductId4) entries.push([4, String(pl.pspProductId4)]);
  if (pl.pspProductId5) entries.push([5, String(pl.pspProductId5)]);
  if (!entries.length) return false;

  return entries.some(([srv, pid]) => {
    if (!pspReady(cfg, srv)) return false;
    if (isMarkedOutOfStock(srv, pid)) return false;
    const cnt = stockMap.get(`${srv}:${pid}`);
    if (cnt !== undefined && cnt <= 0) return false;
    return true;
  });
}
