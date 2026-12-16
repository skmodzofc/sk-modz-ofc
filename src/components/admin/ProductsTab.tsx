"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, Plus, Trash2, Eye, Copy, Check, RefreshCw, Search, Sparkles } from "lucide-react";
import { api, inputCls, labelCls, btnPrimary, btnGhost, cardCls } from "./shared";

const CATEGORIES = [
  { key: "root", label: "ROOT" },
  { key: "android-ios", label: "ANDROID + IOS" },
  { key: "non-root", label: "NON ROOT" },
  { key: "pc", label: "PC" },
  { key: "ios", label: "IOS" },
  { key: "gbox", label: "G BOX + E SING" },
  { key: "ff-guild", label: "FF GUILD BOT" },
  { key: "temp-mail", label: "MI ACCOUNT" },
];
const BADGES = ["", "ONLINE", "OFFLINE", "ONLINE_BLUE", "IOS", "STOCK_AVAILABLE", "UPDATE_COMING_SOON"];

type Plan = {
  id?: number;
  label: string;
  price: number;
  available: boolean;
  delivery: string;
  pspProductId: string | null;
  pspProductId2?: string | null;
  pspProductId3?: string | null;
  _count?: { stockKeys: number };
};
type Product = {
  id: number;
  name: string;
  category: string;
  badge: string | null;
  image: string;
  active: boolean;
  supportsReset: boolean;
  setupVideoUrl?: string | null;
  apkFileUrl?: string | null;
  plans: Plan[];
};

function ProductEditor({
  product,
  pspItems,
  byServer,
  usdRate,
  onSaved,
  onDeleted,
}: {
  product: Product;
  pspItems: PspProd[];
  byServer: Record<1 | 2 | 3 | 4 | 5, PspProd[]>;
  usdRate: number;
  onSaved: () => void;
  onDeleted: () => void;
}) {
  const [form, setForm] = useState<Product>(product);
  const prodDidMount = useRef(false);
  const autoSaveProdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [localPsp, setLocalPsp] = useState<PspProd[]>(pspItems);
  useEffect(() => {
    setForm(product);
  }, [product.id]);
  useEffect(() => {
    const list = localPsp.length ? localPsp : pspItems;
    if (!list.length || usdRate <= 0) return;
    setForm((f) => {
      let changed = false;
      const nextPlans = f.plans.map((pl) => {
        if (pl.delivery !== "PSP" && pl.delivery !== "PSP2" && pl.delivery !== "PSP3") return pl;
        const pid1 = String(pl.pspProductId || "").trim();
        const pid2 = String(pl.pspProductId2 || "").trim();
        const pid3 = String(pl.pspProductId3 || "").trim();
        const m =
          (pid1 ? (byServer?.[1]?.length ? byServer[1] : list).find((x) => String(x.id).trim() === pid1) : undefined) ||
          (pid2 ? (byServer?.[2] || []).find((x) => String(x.id).trim() === pid2) : undefined) ||
          (pid3 ? (byServer?.[3] || []).find((x) => String(x.id).trim() === pid3) : undefined);
        if (m && m.price !== undefined) {
          const bdt = Math.round(Number(m.price) * usdRate);
          if (pl.price !== bdt) {
            changed = true;
            return { ...pl, price: bdt };
          }
        }
        return pl;
      });
      return changed ? { ...f, plans: nextPlans } : f;
    });
  }, [usdRate, pspItems, localPsp, product.id]);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [savedPulse, setSavedPulse] = useState(false);
  const [focusPlanIdx, setFocusPlanIdx] = useState<number | null>(null);
  const [showGroups, setShowGroups] = useState(false);
  const [groupQ, setGroupQ] = useState("");

  const set = (patch: Partial<Product>) => setForm((f) => ({ ...f, ...patch }));
  const setPlan = (i: number, patch: Partial<Plan>) =>
    setForm((f) => ({
      ...f,
      plans: f.plans.map((p, j) => (j === i ? { ...p, ...patch } : p)),
    }));

  useEffect(() => {
    if (!prodDidMount.current) {
      prodDidMount.current = true;
      return;
    }
    if (autoSaveProdTimer.current) clearTimeout(autoSaveProdTimer.current);
    setMsg("Saving...");
    autoSaveProdTimer.current = setTimeout(async () => {
      try {
        await api(`/api/admin/products/${form.id}`, { method: "PUT", body: form });
        setMsg("Auto-saved ✔");
        setSavedPulse(true);
        setTimeout(() => setSavedPulse(false), 1800);
      } catch (e) {
        setMsg(e instanceof Error ? e.message : "Save failed");
      }
    }, 120);
    return () => { if (autoSaveProdTimer.current) clearTimeout(autoSaveProdTimer.current); };
  }, [form]);

  const save = async () => {
    setBusy(true);
    setMsg("");
    try {
      await api(`/api/admin/products/${form.id}`, {
        method: "PUT",
        body: form,
      });
      setMsg("Saved ✔");
      onSaved();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Save failed");
    } finally {
      setBusy(false);
    }
  };

  const uploadApkFile = async (file: File) => {
    setMsg("Uploading file...");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d.error || "Upload failed");
      set({ apkFileUrl: d.url });
      setMsg("File uploaded — press Save to keep it.");
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Upload failed");
    }
  };

  const uploadImage = async (file: File) => {
    setMsg("Uploading...");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d.error || "Upload failed");
      set({ image: d.url });
      setMsg("Image uploaded — press Save to keep it.");
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Upload failed");
    }
  };

  const autoDetectPlans = async (byGroup?: string) => {
    setMsg("Detecting IDs from Servers 1, 2, 3...");
    let list = localPsp.length ? localPsp : pspItems;
    let srvMap = byServer;
    if (!list.length || (!srvMap[2]?.length && !srvMap[3]?.length)) {
      const d = await api<{ products: PspProd[]; byServer?: Record<1 | 2 | 3 | 4 | 5, PspProd[]> }>("/api/admin/psp-products").catch(() => ({ products: [] as PspProd[], byServer: undefined }));
      list = d.products || [];
      if (d.byServer) srvMap = d.byServer;
      if (list.length) setLocalPsp(list);
    }
    const found = byGroup
      ? matchPspPlans(form.name, list, byGroup, usdRate)
      : matchAllServersPlans(form.name, srvMap, list, usdRate);
    if (!found.length) {
      setShowGroups(true);
      setMsg("Exact name match পাওয়া যায়নি — নিচে থেকে PHP Group সিলেক্ট করুন:");
      return;
    }
    setForm((f) => {
      const next = f.plans.map((pl) => ({ ...pl }));
      let addedCount = 0;
      for (const fp of found) {
        const k = normDurKey(fp.label);
        const matchExisting = next.find((x) => normDurKey(x.label) === k);
        if (matchExisting) {
          if (!matchExisting.pspProductId && fp.pspProductId) { matchExisting.pspProductId = fp.pspProductId; addedCount++; }
          if (!matchExisting.pspProductId2 && fp.pspProductId2) { matchExisting.pspProductId2 = fp.pspProductId2; addedCount++; }
          if (!matchExisting.pspProductId3 && fp.pspProductId3) { matchExisting.pspProductId3 = fp.pspProductId3; addedCount++; }
          if (!(matchExisting as any).pspProductId4 && (fp as any).pspProductId4) { (matchExisting as any).pspProductId4 = (fp as any).pspProductId4; addedCount++; }
          if (!(matchExisting as any).pspProductId5 && (fp as any).pspProductId5) { (matchExisting as any).pspProductId5 = (fp as any).pspProductId5; addedCount++; }
          if (fp.price > 0 && (matchExisting.price <= 0 || fp.price < matchExisting.price)) {
            matchExisting.price = fp.price;
            matchExisting.delivery = fp.delivery;
            addedCount++;
          } else if (matchExisting.delivery === "STOCK" || !matchExisting.delivery) {
            matchExisting.delivery = fp.delivery || (matchExisting.pspProductId ? "PSP" : matchExisting.pspProductId2 ? "PSP2" : "PSP3");
          }
        } else {
          next.push(fp);
          addedCount++;
        }
      }
      setMsg(addedCount ? `Synced ${addedCount} Server ID(s) — press Save Product!` : "All Server 1/2/3 IDs already synced ✔");
      return { ...f, plans: sortPlansSerial(next) };
    });
    setShowGroups(false);
  };

  const remove = async () => {
    if (!confirm(`Delete "${form.name}" and all its plans/stock?`)) return;
    try {
      await api(`/api/admin/products/${form.id}`, { method: "DELETE" });
      onDeleted();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Delete failed");
    }
  };

  return (
    <div className="border-t border-line px-5 py-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls}>PRODUCT NAME</label>
          <input className={inputCls} value={form.name} onChange={(e) => set({ name: e.target.value })} />
        </div>
        <div>
          <label className={labelCls}>CATEGORY</label>
          <select className={inputCls} value={form.category} onChange={(e) => set({ category: e.target.value })}>
            {CATEGORIES.map((c) => (
              <option key={c.key} value={c.key}>{c.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>IMAGE URL</label>
          <input className={inputCls} value={form.image} onChange={(e) => set({ image: e.target.value })} />
          <div className="mt-2 flex items-center gap-3">
            <label className="cursor-pointer rounded-full border border-line px-4 py-1.5 text-xs font-bold hover:border-magenta hover:text-magenta">
              Upload image
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) uploadImage(f);
                  e.target.value = "";
                }}
              />
            </label>
            {form.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={form.image} alt="" className="h-9 w-9 rounded-lg object-cover" />
            )}
          </div>
        </div>
        <div>
          <label className={labelCls}>BADGE</label>
          <select className={inputCls} value={form.badge ?? ""} onChange={(e) => set({ badge: e.target.value || null })}>
            {BADGES.map((b) => (
              <option key={b} value={b}>{(b === "STOCK_AVAILABLE" ? "STOCK AVAILABLE" : b === "UPDATE_COMING_SOON" ? "UPDATE COMING SOON" : b) || "(none)"}</option>
            ))}
          </select>
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={form.active} onChange={(e) => set({ active: e.target.checked })} className="h-4 w-4 accent-fuchsia-600" />
          Active (visible in shop)
        </label>
        <label className="flex items-center gap-2 text-sm font-semibold">
          <input type="checkbox" checked={form.supportsReset} onChange={(e) => set({ supportsReset: e.target.checked })} className="h-4 w-4 accent-fuchsia-600" />
          Key reset supported
        </label>
        <div>
          <label className={labelCls}>SET-UP VIDEO URL (YOUTUBE)</label>
          <input className={inputCls} value={form.setupVideoUrl ?? ""} onChange={(e) => set({ setupVideoUrl: e.target.value })} placeholder="https://youtube.com/..." />
        </div>
        <div>
          <label className={labelCls}>UPDATED APK / FILE URL</label>
          <input className={inputCls} value={form.apkFileUrl ?? ""} onChange={(e) => set({ apkFileUrl: e.target.value })} placeholder="https://..." />
        </div>
      </div>
      <div className="mt-6 border-t border-line pt-5">
        <h4 className="mb-3 text-sm font-extrabold uppercase tracking-wider text-ink">Plans</h4>

        <div className="mb-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setForm((f) => ({
                ...f,
                plans: [{ label: "", price: 0, available: true, delivery: "PSP", pspProductId: null }, ...f.plans],
              }))
            }
            className={`${btnGhost} flex items-center gap-1.5`}
          >
            <Plus className="h-3.5 w-3.5" /> Add plan
          </button>
          <button
            type="button"
            onClick={() => void autoDetectPlans()}
            className={`${btnGhost} inline-flex items-center gap-1.5 text-magenta`}
          >
            <Sparkles className="h-3.5 w-3.5" /> Auto-Detect PHP IDs
          </button>
          
          <button type="button" onClick={remove} className="rounded-full bg-rose-50 px-4 py-2 text-sm font-bold text-rose-600">
            Delete Product
          </button>
          {msg && <span className="text-sm font-semibold text-emerald-600">{msg}</span>}
        </div>

        {showGroups && (
          <div className="mb-4 rounded-2xl border border-line bg-lav-soft p-3">
            <input
              className={`${inputCls} mb-2`}
              value={groupQ}
              onChange={(e) => setGroupQ(e.target.value)}
              placeholder="Search PHP group or product name..."
            />
            <div className="flex max-h-44 flex-wrap gap-1.5 overflow-y-auto">
              {Array.from(new Set((localPsp.length ? localPsp : pspItems).map((x) => x.groupName || x.name)))
                .filter((g) => g.toLowerCase().includes(groupQ.toLowerCase()))
                .slice(0, 40)
                .map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => void autoDetectPlans(g)}
                    className="rounded-full border border-line bg-white px-3 py-1 text-xs font-bold text-ink hover:border-magenta hover:text-magenta"
                  >
                    + {g}
                  </button>
                ))}
            </div>
          </div>
        )}

        <div className="space-y-3">
          {form.plans.map((p, i) => {
            const pid1 = String(p.pspProductId || "").trim();
            const pid2 = String(p.pspProductId2 || "").trim();
            const pid3 = String(p.pspProductId3 || "").trim();
            const pid4 = String((p as any).pspProductId4 || "").trim();
            const pid5 = String((p as any).pspProductId5 || "").trim();
            const s1 = byServer?.[1]?.length ? byServer[1] : (localPsp.length ? localPsp : pspItems);
            const s2 = byServer?.[2] || [];
            const s3 = byServer?.[3] || [];
            const s4 = byServer?.[4] || [];
            const s5 = byServer?.[5] || [];
            const pspMatch =
              (pid1 ? s1.find((x) => String(x.id).trim() === pid1) : undefined) ||
              (pid2 ? s2.find((x) => String(x.id).trim() === pid2) : undefined) ||
              (pid3 ? s3.find((x) => String(x.id).trim() === pid3) : undefined) ||
              (pid4 ? s4.find((x) => String(x.id).trim() === pid4) : undefined) ||
              (pid5 ? s5.find((x) => String(x.id).trim() === pid5) : undefined);
            return (
              <div key={i} className="grid items-end gap-3 rounded-2xl border border-line bg-lav-soft/60 p-3.5 sm:grid-cols-2">
                <div className="relative">
                  <label className={labelCls}>LABEL</label>
                  <input
                    className={inputCls}
                    value={p.label}
                    onFocus={() => setFocusPlanIdx(i)}
                    onChange={(e) => setPlan(i, { label: e.target.value })}
                    placeholder="Tap to pick duration..."
                  />
                  {focusPlanIdx === i && (() => {
                    const apiOpts = matchPspPlans(form.name, pspItems, undefined, usdRate);
                    const opts = apiOpts.length
                      ? apiOpts
                      : ["1 DAY", "3 DAYS", "7 DAYS", "15 DAYS", "30 DAYS"].map((lbl) => ({
                          label: lbl,
                          price: p.price,
                          available: true,
                          delivery: p.delivery,
                          pspProductId: p.pspProductId,
                        }));
                    return (
                      <div className="mt-1.5 flex flex-wrap gap-1.5 rounded-xl border border-line bg-white p-2 shadow-lg">
                        {opts.map((opt, oi) => (
                          <button
                            key={oi}
                            type="button"
                            onClick={() => {
                              setPlan(i, {
                                label: opt.label,
                                ...(opt.pspProductId ? { pspProductId: opt.pspProductId, delivery: "PSP", price: opt.price } : {}),
                              });
                              setFocusPlanIdx(null);
                            }}
                            className="rounded-full border border-magenta/30 bg-[#fbe7f8] px-2.5 py-1 text-[11px] font-extrabold text-magenta hover:bg-magenta hover:text-white"
                          >
                            {opt.label}{opt.pspProductId ? ` · ৳${opt.price}` : ""}
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => setFocusPlanIdx(null)}
                          className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-bold text-muted"
                        >
                          ✕
                        </button>
                      </div>
                    );
                  })()}
                </div>

                <div>
                  <label className={labelCls}>PRICE ৳</label>
                  <input
                    type="number"
                    className={inputCls}
                    value={p.price}
                    onChange={(e) => setPlan(i, { price: Number(e.target.value) })}
                  />
                </div>

                <div>
                  <label className={labelCls}>DELIVERY</label>
                  <select
                    className={inputCls}
                    value={p.delivery}
                    onChange={(e) => {
                      const val = e.target.value;
                      const srv = val === "PSP5" ? 5 : val === "PSP4" ? 4 : val === "PSP3" ? 3 : val === "PSP2" ? 2 : val === "PSP" ? 1 : 0;
                      const patch: Record<string, unknown> = { delivery: val };
                      if (srv > 0) {
                        const field = srv === 1 ? "pspProductId" : `pspProductId${srv}`;
                        const curVal = (p as Record<string, unknown>)[field];
                        if (!curVal) {
                          const list = byServer?.[srv as 1 | 2 | 3 | 4 | 5] || [];
                          const matched = matchPspPlans(form.name, list, undefined, usdRate);
                          const hit = matched.find((m) => normDurKey(m.label) === normDurKey(p.label));
                          if (hit?.pspProductId) patch[field] = hit.pspProductId;
                        }
                        setTimeout(() => {
                          const el = document.getElementById(`plan-pid-${form.id}-${i}-${srv}`) as HTMLInputElement | null;
                          if (el) { el.focus(); el.scrollIntoView({ behavior: "smooth", block: "center" }); }
                        }, 80);
                      }
                      setPlan(i, patch as any);
                    }}
                  >
                    <option value="STOCK">My stock</option>
                    <option value="PSP">PSP server 1</option>
                    <option value="PSP2">PSP server 2</option>
                    <option value="PSP3">PSP server 3</option>
                    <option value="PSP4">Delta mod (PSP4)</option>
                    <option value="PSP5">Rox mods (PSP5)</option>
                    <option value="TEMPMAIL">Temp Mail</option>
                  </select>
                </div>

                <div>
                  <label className={labelCls}>PHP COST → BDT (৳{usdRate}/$)</label>
                  {pspMatch && pspMatch.price !== undefined ? (
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2.5 text-xs font-extrabold">
                      <span className="font-mono text-emerald-700">
                        ${Number(pspMatch.price).toFixed(2)} = ৳{Math.round(Number(pspMatch.price) * usdRate)}
                      </span>
                      <button
                        type="button"
                        onClick={() => setPlan(i, { price: Math.round(Number(pspMatch.price) * usdRate) })}
                        className="rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-extrabold text-white"
                      >
                        Set ৳{Math.round(Number(pspMatch.price) * usdRate)}
                      </button>
                    </div>
                  ) : (
                    <div className="rounded-xl border border-line bg-white/70 px-3 py-2.5 text-xs font-semibold text-muted">
                      ID match not found
                    </div>
                  )}
                </div>

                <div className="col-span-full grid grid-cols-3 gap-2">
                  <div>
                    <label className={labelCls}>SERVER 1 ID</label>
                    <input
                      className={inputCls}
                      value={p.pspProductId ?? ""}
                      onChange={(e) => { const v = e.target.value || null; setPlan(i, { pspProductId: v, ...(v && p.delivery === "STOCK" ? { delivery: "PSP" } : {}) }); }}
                      id={`plan-pid-${form.id}-${i}-1`} placeholder="ID 1"
                    />
                  </div>
                  <div>
                    <label className={labelCls}>SERVER 2 ID</label>
                    <input
                      className={inputCls}
                      value={p.pspProductId2 ?? ""}
                      onChange={(e) => { const v = e.target.value || null; setPlan(i, { pspProductId2: v, ...(v && p.delivery === "STOCK" ? { delivery: "PSP2" } : {}) }); }}
                      id={`plan-pid-${form.id}-${i}-2`} placeholder="ID 2"
                    />
                  </div>
                  <div>
                    <label className={labelCls}>SERVER 3 ID</label>
                    <input
                      className={inputCls}
                      value={p.pspProductId3 ?? ""}
                      onChange={(e) => { const v = e.target.value || null; setPlan(i, { pspProductId3: v, ...(v && p.delivery === "STOCK" ? { delivery: "PSP3" } : {}) }); }}
                      id={`plan-pid-${form.id}-${i}-3`} placeholder="ID 3"
                    />
                  </div>
                  <div>
                    <label className={labelCls}>DELTA MOD ID</label>
                    <input className={inputCls} value={(p as any).pspProductId4 ?? ""} onChange={(e) => { const v = e.target.value || null; setPlan(i, { ...(p as any), pspProductId4: v, ...(v && p.delivery === "STOCK" ? { delivery: "PSP4" } : {}) } as any); }} id={`plan-pid-${form.id}-${i}-4`} placeholder="Delta ID" />
                  </div>
                  <div>
                    <label className={labelCls}>ROX MODS ID</label>
                    <input className={inputCls} value={(p as any).pspProductId5 ?? ""} onChange={(e) => { const v = e.target.value || null; setPlan(i, { ...(p as any), pspProductId5: v, ...(v && p.delivery === "STOCK" ? { delivery: "PSP5" } : {}) } as any); }} id={`plan-pid-${form.id}-${i}-5`} placeholder="Rox ID" />
                  </div>
                  {savedPulse && (
                    <div className="col-span-full flex items-center gap-1.5 text-xs font-extrabold text-emerald-600 animate-pulse">
                      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[10px] text-white">✓</span>
                      Saved & Verified
                    </div>
                  )}
                </div>

                <div className="col-span-full flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 text-xs font-bold">
                    <input
                      type="checkbox"
                      checked={p.available}
                      onChange={(e) => setPlan(i, { available: e.target.checked })}
                      className="h-4 w-4 accent-fuchsia-600"
                    />
                    On sale
                  </label>
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, plans: f.plans.filter((_, j) => j !== i) }))}
                    className="grid h-9 w-9 place-items-center rounded-full bg-rose-100 text-rose-500"
                    aria-label="Remove plan"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
    </div>
  </div>
    );
}

function sortPlansSerial(plans: Plan[]): Plan[] {
  const toDays = (lbl: string) => {
    const s = (lbl || "").trim().toLowerCase();
    if (!s) return -1; // keep newly added empty plan right at the top under buttons
    if (s.includes("lifetime") || s.includes("permanent")) return 99999;
    const m = s.match(/(\d+(?:\.\d+)?)\s*(h|hr|hrs|hour|hours|d|day|days|w|week|weeks|m|mo|month|months|y|yr|year|years)/i);
    if (!m) return 9999;
    const n = Number(m[1]), u = m[2].toLowerCase();
    if (u.startsWith("h")) return n / 24;
    if (u.startsWith("w")) return n * 7;
    if (u.startsWith("m")) return n * 30;
    if (u.startsWith("y")) return n * 365;
    return n;
  };
  return [...plans].sort((a, b) => toDays(a.label) - toDays(b.label));
}

function normDurKey(lbl: string): string {
  const s = (lbl || "").toLowerCase();
  if (s.includes("lifetime") || s.includes("permanent")) return "lifetime";
  const m = s.match(/(\d+(?:\.\d+)?)\s*(h|hr|hrs|hour|hours|d|day|days|w|week|weeks|m|mo|month|months|y|yr|year|years)/i);
  if (!m) return s.replace(/[^a-z0-9]/g, "");
  const n = m[1], u = m[2][0].toLowerCase();
  return `${n}${u}`;
}

function matchAllServersPlans(productName: string, srvMap: Record<1 | 2 | 3 | 4 | 5, PspProd[]>, fallbackList: PspProd[], usdRate = 120): Plan[] {
  const l1 = matchPspPlans(productName, srvMap[1]?.length ? srvMap[1] : fallbackList.filter((x) => (x.server ?? 1) === 1), undefined, usdRate);
  const l2 = matchPspPlans(productName, srvMap[2]?.length ? srvMap[2] : fallbackList.filter((x) => x.server === 2), undefined, usdRate);
  const l3 = matchPspPlans(productName, srvMap[3]?.length ? srvMap[3] : fallbackList.filter((x) => x.server === 3), undefined, usdRate);
  const l4 = matchPspPlans(productName, srvMap[4]?.length ? srvMap[4] : fallbackList.filter((x) => x.server === 4), undefined, usdRate);
  const l5 = matchPspPlans(productName, srvMap[5]?.length ? srvMap[5] : fallbackList.filter((x) => x.server === 5), undefined, usdRate);
  const merged = new Map<string, Plan & { _bestPrice?: number }>();
  const applySrv = (list: Plan[], srv: 1 | 2 | 3 | 4 | 5) => {
    const deliv = srv === 5 ? "PSP5" : srv === 4 ? "PSP4" : srv === 2 ? "PSP2" : srv === 3 ? "PSP3" : "PSP";
    for (const p of list) {
      const k = normDurKey(p.label);
      const ex = merged.get(k);
      if (!ex) {
        merged.set(k, {
          ...p,
          delivery: deliv,
          pspProductId: srv === 1 ? p.pspProductId : null,
          pspProductId2: srv === 2 ? p.pspProductId : null,
          pspProductId3: srv === 3 ? p.pspProductId : null,
          pspProductId4: srv === 4 ? p.pspProductId : null,
          pspProductId5: srv === 5 ? p.pspProductId : null,
          _bestPrice: p.price,
        });
      } else {
        if (srv === 1) ex.pspProductId = p.pspProductId;
        if (srv === 2) ex.pspProductId2 = p.pspProductId;
        if (srv === 3) ex.pspProductId3 = p.pspProductId;
        if (srv === 4) (ex as any).pspProductId4 = p.pspProductId;
        if (srv === 5) (ex as any).pspProductId5 = p.pspProductId;
        const curBest = ex._bestPrice ?? ex.price;
        if (p.price > 0 && (curBest <= 0 || p.price < curBest)) {
          ex.price = p.price;
          ex.delivery = deliv;
          ex._bestPrice = p.price;
        }
      }
    }
  };
  applySrv(l1, 1);
  applySrv(l2, 2);
  applySrv(l3, 3);
  applySrv(l4, 4);
  applySrv(l5, 5);
  return sortPlansSerial([...merged.values()].map(({ _bestPrice: _, ...rest }) => rest));
}

function matchPspPlans(productName: string, pspItems: PspProd[], byGroup?: string, usdRate = 120): Plan[] {
  const norm = (str: string) => str.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  const compact = (str: string) => str.toLowerCase().replace(/[^a-z0-9]+/g, "");
  const stopWords = new Set(["day", "days", "d", "hr", "hrs", "hour", "hours", "h", "week", "weeks", "w", "month", "months", "m", "year", "years", "lifetime", "key", "keys", "vip", "pro", "root", "non", "android", "ios", "pc"]);
  let matched: PspProd[] = [];
  if (byGroup) {
    matched = pspItems.filter((x) => (x.groupName || x.name) === byGroup);
  } else {
    const words = norm(productName).split(" ").filter((w) => w && !stopWords.has(w));
    const fullCompact = compact(productName);
    if (!words.length && !fullCompact) return [];
    matched = pspItems.filter((item) => {
      const hay = norm(item.name + " " + (item.groupName || ""));
      const hayCompact = compact(item.name + " " + (item.groupName || ""));
      return (words.length > 0 && words.every((w) => hay.includes(w))) || (fullCompact.length >= 3 && hayCompact.includes(fullCompact));
    });
    if (!matched.length && words.length > 1) {
      matched = pspItems.filter((item) => norm(item.name + " " + (item.groupName || "")).includes(words[0]));
    }
  }
  const toDays = (item: PspProd, lbl: string) => {
    const m = lbl.match(/(\d+)\s*(h|hr|hour|d|day|w|week|m|month|y|year)/i);
    if (!m) return typeof item.validityDays === "number" && !Number.isNaN(item.validityDays) ? item.validityDays : 9999;
    const n = Number(m[1]), u = m[2].toLowerCase();
    if (u.startsWith("h")) return n / 24;
    if (u.startsWith("w")) return n * 7;
    if (u.startsWith("m")) return n * 30;
    if (u.startsWith("y")) return n * 365;
    return n;
  };
  return matched.map((item) => {
    let label = item.duration ? item.duration : item.name;
    if (!item.duration) {
      for (const w of norm(productName).split(" ").filter(Boolean)) {
        label = label.split(w).join(" ");
      }
      label = label.replace(/^[-:|()\[\]\s]+|[-:|()\[\]\s]+$/g, "").replace(/\s+/g, " ").trim() || item.name;
    }
    return { label: label.toUpperCase(), price: Math.round((Number(item.price) || 0) * usdRate), available: true, delivery: "PSP", pspProductId: item.id };
  }).sort((a, b) => {
    const ia = matched.find((x) => x.id === a.pspProductId)!;
    const ib = matched.find((x) => x.id === b.pspProductId)!;
    return toDays(ia, a.label) - toDays(ib, b.label);
  });
}

function PspProductsViewer({ onPickName, usdRate }: { onPickName: (name: string) => void; usdRate: number }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [items, setItems] = useState<PspProd[]>([]);
  const [err, setErr] = useState("");
  const [q, setQ] = useState("");
  const [customUrl, setCustomUrl] = useState("");
  const [showUrl, setShowUrl] = useState(false);
  const [copiedId, setCopiedId] = useState("");

  const fetchList = async (urlOverride?: string) => {
    setLoading(true);
    setErr("");
    try {
      const qs = urlOverride ? `?url=${encodeURIComponent(urlOverride)}` : "";
      const d = await api<{ products: PspProd[]; error?: string; savedUrl?: string }>(`/api/admin/psp-products${qs}`);
      setItems(d.products || []);
      if (d.savedUrl && !customUrl) setCustomUrl(d.savedUrl);
      if (d.error) setErr(d.error);
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Failed to load");
    } finally {
      setLoading(false);
    }
  };

  const toggle = () => {
    const next = !open;
    setOpen(next);
    if (next && items.length === 0) void fetchList();
  };

  const copyId = (id: string) => {
    navigator.clipboard?.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(""), 1500);
  };

  const filtered = items.filter(
    (x) =>
      x.name.toLowerCase().includes(q.toLowerCase()) ||
      x.id.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className={`${cardCls} mb-4`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-extrabold text-ink">PHP Server Product IDs</p>
          <p className="text-xs text-muted">এপিআই সার্ভারের সব প্রোডাক্ট আইডি এখান থেকেই দেখুন ও কপি করুন</p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={toggle} className={`${btnPrimary} flex items-center gap-1.5`}>
            <Eye className="h-4 w-4" />
            {open ? "Hide Product IDs" : "Product ID View"}
          </button>
        </div>
      </div>

      {open && (
        <div className="mt-4 border-t border-line pt-4">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <div className="relative min-w-48 flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                className={`${inputCls} pl-9`}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search name or ID..."
              />
            </div>
            <button type="button" onClick={() => void fetchList()} disabled={loading} className={`${btnGhost} flex items-center gap-1`}>
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button type="button" onClick={() => setShowUrl((v) => !v)} className={btnGhost}>
              API URL
            </button>
          </div>

          {showUrl && (
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <input
                className={`${inputCls} flex-1`}
                value={customUrl}
                onChange={(e) => setCustomUrl(e.target.value)}
                placeholder="https://your-php-server.com/api/products.php"
              />
              <button type="button" onClick={() => void fetchList(customUrl)} className={btnPrimary}>
                Save &amp; Load
              </button>
            </div>
          )}

          {err && <p className="mb-2 text-xs font-semibold text-rose-500">{err}</p>}
          {loading ? (
            <p className="text-xs text-muted">Loading from PHP server...</p>
          ) : (
            <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
              {filtered.map((item) => (
                <div key={`${item.id}-${item.name}`} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-lav-soft px-3 py-2">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-extrabold text-ink">{item.name}</p>
                    <p className="font-mono text-[11px] font-bold text-magenta">
                      ID: {item.id}
                      {item.price ? ` · $\${Number(item.price).toFixed(2)} (৳\${Math.round(Number(item.price) * usdRate)})` : ""}
                      {item.duration ? ` · ${item.duration}` : ""}
                      {item.stock ? ` · Stock: ${item.stock}` : ""}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => copyId(item.id)}
                      className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-2.5 py-1 text-[11px] font-bold text-ink hover:border-magenta"
                    >
                      {copiedId === item.id ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                      {copiedId === item.id ? "Copied" : "Copy ID"}
                    </button>
                    <button
                      type="button"
                      onClick={() => onPickName(item.name)}
                      className="rounded-full bg-[#fbe7f8] px-2.5 py-1 text-[11px] font-bold text-magenta"
                    >
                      + Use Name
                    </button>
                  </div>
                </div>
              ))}
              {!filtered.length && !err && (
                <p className="text-xs text-muted">No matching products found.</p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function ProductsTab() {
  const [products, setProducts] = useState<Product[]>([]);
  const [openId, setOpenId] = useState<number | null>(null);
  const [newName, setNewName] = useState("");
  const [error, setError] = useState("");
  const [pspItems, setPspItems] = useState<PspProd[]>([]);
  const [byServer, setByServer] = useState<Record<1 | 2 | 3 | 4 | 5, PspProd[]>>({ 1: [], 2: [], 3: [], 4: [], 5: [] });
  const [usdRate, setUsdRate] = useState<number>(120);
  const [rateInput, setRateInput] = useState<string>("120");
  const [rateMsg, setRateMsg] = useState<string>("");
  const rateTouched = useRef(false);
  const prevRateRef = useRef<number>(120);
  const [showPhpPicker, setShowPhpPicker] = useState(false);
  const [phpPickerQ, setPhpPickerQ] = useState("");
  const [creatingGroup, setCreatingGroup] = useState("");
  const [pickerSrv, setPickerSrv] = useState<1 | 2 | 3>(1);

  const load = useCallback(() => {
    api<{ products: Product[] }>("/api/admin/products")
      .then((d) => setProducts(d.products))
      .catch((e) => setError(e.message));
  }, []);
  useEffect(load, [load]);
  useEffect(() => {
    if (!rateTouched.current || usdRate <= 0) return;
    const oldRate = prevRateRef.current > 0 ? prevRateRef.current : usdRate;
    prevRateRef.current = usdRate;
    setProducts((prev) =>
      prev.map((prod) => ({
        ...prod,
        plans: prod.plans.map((pl) => {
          if (pl.delivery !== "PSP" && pl.delivery !== "PSP2" && pl.delivery !== "PSP3") return pl;
          const pid = String(pl.pspProductId || "").trim();
          const m = pid ? pspItems.find((x) => String(x.id).trim() === pid) : undefined;
          if (m && m.price !== undefined) {
            return { ...pl, price: Math.round(Number(m.price) * usdRate) };
          }
          if (oldRate !== usdRate && pl.price > 0) {
            return { ...pl, price: Math.max(1, Math.round((pl.price / oldRate) * usdRate)) };
          }
          return pl;
        }),
      }))
    );
  }, [usdRate, pspItems]);
  useEffect(() => {
    api<{ products: PspProd[]; usdRate?: number }>("/api/admin/psp-products")
      .then((d) => {
        setPspItems(d.products || []);
        if ((d as any).byServer) setByServer((d as any).byServer);
        if (d.usdRate && !rateTouched.current) {
          prevRateRef.current = d.usdRate;
          setUsdRate(d.usdRate);
          setRateInput(String(d.usdRate));
        }
      })
      .catch(() => {});
  }, []);

  const createFromGroup = async (groupName: string, srv: 1 | 2 | 3 = 1) => {
    setCreatingGroup(groupName);
    try {
      const srvList = byServer[srv]?.length ? byServer[srv] : pspItems;
      const basePlans = matchPspPlans(groupName, srvList, groupName, usdRate).map((pl) => ({
        ...pl,
        delivery: srv === 2 ? "PSP2" : srv === 3 ? "PSP3" : "PSP",
        pspProductId: srv === 1 ? pl.pspProductId : null,
        pspProductId2: srv === 2 ? pl.pspProductId : null,
        pspProductId3: srv === 3 ? pl.pspProductId : null,
      }));
      const allMatched = matchAllServersPlans(groupName, byServer, pspItems, usdRate);
      const mergedMap = new Map<string, Plan>();
      for (const pl of basePlans) mergedMap.set(normDurKey(pl.label), { ...pl });
      for (const ap of allMatched) {
        const k = normDurKey(ap.label);
        const ex = mergedMap.get(k);
        if (!ex) {
          mergedMap.set(k, ap);
        } else {
          if (!ex.pspProductId && ap.pspProductId) ex.pspProductId = ap.pspProductId;
          if (!ex.pspProductId2 && ap.pspProductId2) ex.pspProductId2 = ap.pspProductId2;
          if (!ex.pspProductId3 && ap.pspProductId3) ex.pspProductId3 = ap.pspProductId3;
          if (ap.price > 0 && (ex.price <= 0 || ap.price < ex.price)) {
            ex.price = ap.price;
            ex.delivery = ap.delivery;
          }
        }
      }
      const matched = sortPlansSerial([...mergedMap.values()]);
      const created = await api<{ product: Product }>("/api/admin/products", {
        method: "POST",
        body: { name: groupName },
      });
      if (matched.length && created?.product?.id) {
        await api(`/api/admin/products/${created.product.id}`, {
          method: "PUT",
          body: { ...created.product, plans: matched },
        }).catch(() => {});
      }
      setShowPhpPicker(false);
      setPhpPickerQ("");
      load();
      if (created?.product?.id) setOpenId(created.product.id);
    } finally {
      setCreatingGroup("");
    }
  };

  const addProduct = async () => {
    const name = newName.trim();
    if (!name) {
      setShowPhpPicker((v) => !v);
      return;
    }
    let list = pspItems;
    let srvMap = byServer;
    if (!list.length || (!srvMap[1]?.length && !srvMap[2]?.length && !srvMap[3]?.length)) {
      const d = await api<{ products: PspProd[]; byServer?: Record<1 | 2 | 3 | 4 | 5, PspProd[]> }>("/api/admin/psp-products").catch(() => ({ products: [] as PspProd[], byServer: undefined }));
      list = d.products || [];
      if (d.byServer) { srvMap = d.byServer; setByServer(d.byServer); }
      if (list.length) setPspItems(list);
    }
    const created = await api<{ product: Product }>("/api/admin/products", { method: "POST", body: { name } });
    const matched = matchAllServersPlans(name, srvMap, list, usdRate);
    if (matched.length && created?.product?.id) {
      await api(`/api/admin/products/${created.product.id}`, {
        method: "PUT",
        body: { ...created.product, plans: matched },
      }).catch(() => {});
    }
    setNewName("");
    load();
    if (created?.product?.id) setOpenId(created.product.id);
  };

  return (
    <div>
      <div id="usd_to_bdt_rate_card" className={`${cardCls} mb-4 flex flex-wrap items-end justify-between gap-3`}>
        <div className="min-w-48 flex-1">
          <label className={labelCls}>DOLLAR RATE (1 USD = ? BDT ৳)</label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min="1"
              step="0.5"
              className={`${inputCls} max-w-36 font-mono font-extrabold`}
              value={rateInput}
              onChange={(e) => setRateInput(e.target.value)}
              placeholder="110"
            />
            <span className="text-xs font-bold text-muted">৳ / $1</span>
          </div>
          {rateMsg && <p className="mt-1 text-xs font-bold text-emerald-600">{rateMsg}</p>}
        </div>
        
      </div>
      <div className={`${cardCls} mb-5 flex flex-wrap items-end gap-3`}>
        <div className="min-w-56 flex-1">
          <label className={labelCls}>NEW PRODUCT NAME</label>
          <input className={inputCls} value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="e.g. NEW MOD PRO" />
        </div>
        <button onClick={addProduct} className={btnPrimary}>+ Add Product</button>
        <button
          type="button"
          onClick={() => setShowPhpPicker((v) => !v)}
          className={btnGhost}
        >
          {showPhpPicker ? "Close PHP List" : "Select from PHP"}
        </button>
        {showPhpPicker && (
          <div className="mt-2 w-full border-t border-line pt-3">
            <input
              className={`${inputCls} mb-2.5`}
              value={phpPickerQ}
              onChange={(e) => setPhpPickerQ(e.target.value)}
              placeholder="Search product across all 3 portals (e.g. ANGRY MOD)..."
              autoFocus
            />
            <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
              {(() => {
                const combined = [
                  ...(byServer[1] || []),
                  ...(byServer[2] || []),
                  ...(byServer[3] || []),
                  ...(byServer[4] || []),
                  ...(byServer[5] || []),
                  ...pspItems,
                ];
                const seen = new Map<string, string>();
                for (const item of combined) {
                  const g = (item.groupName || item.name || "").trim();
                  if (!g) continue;
                  const key = g.toLowerCase();
                  if (!seen.has(key)) seen.set(key, g);
                }
                const groups = Array.from(seen.values()).filter((g) =>
                  g.toLowerCase().includes(phpPickerQ.trim().toLowerCase())
                );
                if (!groups.length) {
                  return <p className="text-xs text-muted">No matching products found across portals.</p>;
                }
                return groups.slice(0, 300).map((g) => {
                  const plans = matchAllServersPlans(g, byServer, pspItems, usdRate);
                  const bestSrv =
                    byServer[1]?.some((x) => (x.groupName || x.name) === g) ? 1
                    : byServer[2]?.some((x) => (x.groupName || x.name) === g) ? 2
                    : 3;
                  return (
                    <div
                      key={g}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-lav-soft px-3 py-2.5"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <p className="truncate text-xs font-extrabold text-ink">{g}</p>
                          {([1, 2, 3, 4, 5] as const).filter((sn) => byServer[sn]?.some((x) => (x.groupName || x.name) === g)).map((sn) => (
                            <span key={sn} className="rounded-full bg-magenta/10 px-1.5 py-0.5 text-[9px] font-black text-magenta">S{sn}</span>
                          ))}
                        </div>
                        <p className="mt-0.5 truncate text-[11px] font-semibold text-muted">
                          {plans.map((pl) => `${pl.label} (৳${pl.price})`).join(" · ")}
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={creatingGroup === g}
                        onClick={() => void createFromGroup(g, bestSrv)}
                        className="rounded-full bg-gradient-to-r from-fuchsia-500 to-purple-600 px-3 py-1.5 text-[11px] font-extrabold text-white shadow-sm disabled:opacity-60"
                      >
                        {creatingGroup === g ? "Creating..." : `+ Create (${plans.length})`}
                      </button>
                    </div>
                  );
                });
              })()}
            </div>
          </div>
        )}
      </div>
            {error && <p className="mb-3 text-sm font-medium text-rose-600">{error}</p>}

      <div className="space-y-3">
        {products.map((p) => (
          <div key={p.id} className={`${cardCls} p-0`}>
            <button
              onClick={() => setOpenId(openId === p.id ? null : p.id)}
              className="flex w-full items-center gap-3 px-5 py-4 text-left"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.image} alt="" className="h-11 w-11 rounded-xl object-cover" />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-extrabold">{p.name}</span>
                <span className="block text-xs text-muted">
                  {CATEGORIES.find((c) => c.key === p.category)?.label ?? p.category} · {p.plans.length} plans
                  {!p.active && " · hidden"}
                </span>
              </span>
              <ChevronDown className={`h-5 w-5 text-muted transition-transform ${openId === p.id ? "rotate-180" : ""}`} />
            </button>
            {openId === p.id && (
              <ProductEditor product={p} pspItems={pspItems} byServer={byServer} usdRate={usdRate} onSaved={load} onDeleted={load} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
