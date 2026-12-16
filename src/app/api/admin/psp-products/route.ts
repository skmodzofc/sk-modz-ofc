import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { getConfig, pspReady } from "@/lib/config";
import { db } from "@/lib/db";

type PspProd = {
  id: string;
  name: string;
  groupName?: string;
  price?: string;
  duration?: string;
  validityDays?: number;
  stock?: string;
  server?: 1 | 2 | 3 | 4 | 5;
};

function extractList(data: unknown, server: 1 | 2 | 3 | 4 | 5): PspProd[] {
  const rec = data && typeof data === "object" ? (data as Record<string, unknown>) : null;
  const nestedData = rec?.data && typeof rec.data === "object" ? (rec.data as Record<string, unknown>) : null;
  const groups = Array.isArray(nestedData?.groups) ? nestedData.groups : Array.isArray(rec?.groups) ? rec.groups : null;
  if (groups) {
    const out: PspProd[] = [];
    for (const g of groups) {
      if (!g || typeof g !== "object") continue;
      const gr = g as Record<string, unknown>;
      const gName = String(gr.group_name ?? gr.name ?? "").trim();
      const prods = Array.isArray(gr.products) ? gr.products : [];
      for (const item of prods) {
        if (!item || typeof item !== "object") continue;
        const r = item as Record<string, unknown>;
        const id = String(r.id ?? r.plan_id ?? r.product_id ?? "").trim();
        const name = String(r.name ?? r.title ?? "").trim();
        if (!id && !name) continue;
        out.push({
          id: id || name,
          name: name || `Product #${id}`,
          groupName: gName || undefined,
          price: r.price !== undefined ? String(r.price) : undefined,
          duration: name || undefined,
          stock: r.stock_count !== undefined ? String(r.stock_count) : r.in_stock === false ? "0" : undefined,
          server,
        });
      }
    }
    if (out.length) return out;
  }
  const arr = Array.isArray(data)
    ? data
    : data && typeof data === "object"
      ? (data as Record<string, unknown>).products ||
        (data as Record<string, unknown>).plans ||
        (data as Record<string, unknown>).data ||
        (data as Record<string, unknown>).items ||
        (data as Record<string, unknown>).list ||
        (data as Record<string, unknown>).result
      : null;
  if (!Array.isArray(arr)) return [];
  const out: PspProd[] = [];
  for (const item of arr) {
    if (!item || typeof item !== "object") continue;
    const r = item as Record<string, unknown>;
    const id = String(r.id ?? r.plan_id ?? r.product_id ?? r.productId ?? r.pid ?? "").trim();
    const name = String(r.name ?? r.product_name ?? r.plan_name ?? r.title ?? r.label ?? "").trim();
    if (!id && !name) continue;
    const dur =
      r.validity && r.validity_unit
        ? `${r.validity} ${r.validity_unit}`
        : r.validity !== undefined
          ? String(r.validity)
          : r.duration !== undefined
            ? String(r.duration)
            : r.validity_days !== undefined
              ? `${r.validity_days} days`
              : undefined;
    out.push({
      id: id || name,
      name: name || `Product #${id}`,
      groupName: r.group_name ? String(r.group_name).trim() : (r.product_name ? String(r.product_name).trim() : undefined),
      price: r.price !== undefined ? String(r.price) : r.rate !== undefined ? String(r.rate) : r.cost !== undefined ? String(r.cost) : undefined,
      duration: dur,
      validityDays: r.validity_days !== undefined ? Number(r.validity_days) : undefined,
      stock: r.stock !== undefined ? String(r.stock) : undefined,
      server,
    });
  }
  return out;
}

async function fetchCandidates(urls: string[], apiKey: string, server: 1 | 2 | 3 | 4 | 5) {
  for (const url of urls) {
    for (const method of ["GET", "POST"] as const) {
      try {
        const res = await fetch(url, {
          method,
          headers: {
            "X-API-Token": apiKey,
            "User-Agent": "Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36",
            Accept: "application/json",
            Authorization: `Bearer ${apiKey}`,
            ...(method === "POST" ? { "Content-Type": "application/json" } : {}),
          },
          body: method === "POST" ? JSON.stringify({ api_key: apiKey }) : undefined,
          cache: "no-store",
        });
        if (!res.ok) continue;
        const data = await res.json().catch(() => null);
        const list = extractList(data, server);
        if (list.length > 0) return { list, usedUrl: url };
      } catch {}
    }
  }
  return { list: [] as PspProd[], usedUrl: "" };
}

async function fetchServerList(server: 1 | 2 | 3 | 4 | 5, cfg: Record<string, string>, customUrl = "") {
  const p = server === 1 ? "psp" : `psp${server}`;
  if (server > 1 && !pspReady(cfg, server)) return { list: [] as PspProd[], usedUrl: "" };
  const apiKey = (cfg[`${p}_api_key`] || "").trim();
  if (!apiKey) return { list: [] as PspProd[], usedUrl: "" };

  const urls = new Set<string>();
  if (server === 1 && customUrl) urls.add(customUrl);
  for (const base of [cfg[`${p}_generate_url`], cfg[`${p}_balance_url`]]) {
    if (!base) continue;
    try {
      const u = new URL(base);
      if (base.includes("licensemanager.site") || base.includes("/api/v1/")) {
        urls.add(`${u.origin}/api/v1/catalog.php`);
      } else if (base.includes("keymanager.shop") || base.includes("action=")) {
        for (const act of ["products", "get_products", "plans"]) {
          const nu = new URL(u.origin + u.pathname);
          nu.searchParams.set("action", act);
          nu.searchParams.set("api_key", apiKey);
          urls.add(nu.toString());
        }
      } else {
        const dir = u.pathname.replace(/\/[^/]*$/, "");
        urls.add(`${u.origin}${dir}/products.php`);
        urls.add(`${u.origin}${dir}/products`);
      }
    } catch {}
  }
  return fetchCandidates([...urls], apiKey, server);
}

export async function GET(req: Request) {
  const gate = await requireAdmin("products");
  if ("error" in gate) return gate.error;
  const cfg = await getConfig();
  const custom = new URL(req.url).searchParams.get("url")?.trim() || "";
  const saved = (await db.setting.findUnique({ where: { key: "psp_products_url" } }))?.value?.trim() || "";

  if (custom) {
    await db.setting.upsert({
      where: { key: "psp_products_url" },
      update: { value: custom },
      create: { key: "psp_products_url", value: custom },
    });
  }

  const [r1, r2, r3, r4, r5, rateRow] = await Promise.all([
    fetchServerList(1, cfg, custom || saved),
    fetchServerList(2, cfg),
    fetchServerList(3, cfg),
    fetchServerList(4, cfg),
    fetchServerList(5, cfg),
    db.setting.findUnique({ where: { key: "usd_to_bdt_rate" } }),
  ]);

  const usdRate = Number(rateRow?.value) > 0 ? Number(rateRow?.value) : 120;
  const all = [...r1.list, ...r2.list, ...r3.list, ...r4.list, ...r5.list];
  if (!all.length) {
    return NextResponse.json({
      products: [],
      byServer: { 1: [], 2: [], 3: [], 4: [], 5: [] },
      savedUrl: custom || saved,
      usdRate,
      error: "PHP সার্ভার থেকে প্রোডাক্ট লিস্ট পাওয়া যায়নি।",
    });
  }
  return NextResponse.json({
    products: r1.list.length ? r1.list : all,
    byServer: { 1: r1.list, 2: r2.list, 3: r3.list, 4: r4.list, 5: r5.list },
    usedUrl: r1.usedUrl || r2.usedUrl || r3.usedUrl,
    usdRate,
  });
}

export async function POST(req: Request) {
  const gate = await requireAdmin("products");
  if ("error" in gate) return gate.error;
  const body = await req.json().catch(() => null);
  const rate = Number(body?.rate);
  if (!Number.isFinite(rate) || rate <= 0) {
    return NextResponse.json({ error: "Valid dollar rate required." }, { status: 400 });
  }
  await db.setting.upsert({
    where: { key: "usd_to_bdt_rate" },
    update: { value: String(rate) },
    create: { key: "usd_to_bdt_rate", value: String(rate) },
  });

  let updatedCount = 0;
  if (body?.applyAll) {
    const cfg = await getConfig();
    const saved = (await db.setting.findUnique({ where: { key: "psp_products_url" } }))?.value?.trim() || "";
    const [r1, r2, r3] = await Promise.all([
      fetchServerList(1, cfg, saved),
      fetchServerList(2, cfg),
      fetchServerList(3, cfg),
    ]);
    const map1 = new Map(r1.list.filter((x) => x.price !== undefined).map((x) => [x.id, Number(x.price)]));
    const map2 = new Map(r2.list.filter((x) => x.price !== undefined).map((x) => [x.id, Number(x.price)]));
    const map3 = new Map(r3.list.filter((x) => x.price !== undefined).map((x) => [x.id, Number(x.price)]));
    const plans = await db.plan.findMany({ where: { delivery: { in: ["PSP", "PSP2", "PSP3"] } } });
    for (const pl of plans) {
      const p1 = pl.pspProductId ? map1.get(pl.pspProductId) : undefined;
      const p2 = (pl as any).pspProductId2 ? map2.get((pl as any).pspProductId2) : undefined;
      const p3 = (pl as any).pspProductId3 ? map3.get((pl as any).pspProductId3) : undefined;
      const usd = p1 ?? p2 ?? p3;
      if (usd !== undefined) {
        await db.plan.update({ where: { id: pl.id }, data: { price: Math.round(usd * rate) } });
        updatedCount++;
      }
    }
  }
  return NextResponse.json({ ok: true, rate, updatedCount });
}
