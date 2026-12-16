"use client";

import { useCallback, useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { api, inputCls, labelCls, btnPrimary, cardCls, STATUS_STYLES, fmtDate } from "./shared";

type ProductLite = { id: number; name: string; plans: { id: number; label: string; price: number }[] };
type KeyRow = { id: number; value: string; status: string; createdAt: string };

export default function StockTab() {
  const [products, setProducts] = useState<ProductLite[]>([]);
  const [planId, setPlanId] = useState<number>(0);
  const [counts, setCounts] = useState<{ available: number; sold: number } | null>(null);
  const [keys, setKeys] = useState<KeyRow[]>([]);
  const [paste, setPaste] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    api<{ products: ProductLite[] }>("/api/admin/products").then((d) => {
      setProducts(d.products);
      const first = d.products.find((p) => p.plans.length > 0);
      if (first) setPlanId(first.plans[0].id);
    });
  }, []);

  const loadKeys = useCallback(() => {
    if (!planId) return;
    api<{ available: number; sold: number; keys: KeyRow[] }>(`/api/admin/stock?planId=${planId}`)
      .then((d) => {
        setCounts({ available: d.available, sold: d.sold });
        setKeys(d.keys);
      })
      .catch(() => null);
  }, [planId]);
  useEffect(loadKeys, [loadKeys]);

  const addKeys = async () => {
    const list = paste.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    if (!planId || list.length === 0) return;
    const d = await api<{ added: number }>("/api/admin/stock", {
      method: "POST",
      body: { planId, keys: list },
    });
    setMsg(`Added ${d.added} key(s) ✔`);
    setPaste("");
    loadKeys();
  };

  const deleteKey = async (id: number) => {
    await api("/api/admin/stock", { method: "DELETE", body: { id } });
    loadKeys();
  };

  return (
    <div>
      <div className={`${cardCls} mb-5`}>
        <label className={labelCls}>SELECT PLAN</label>
        <select className={inputCls} value={planId} onChange={(e) => setPlanId(Number(e.target.value))}>
          {products.map((p) =>
            p.plans.map((pl) => (
              <option key={pl.id} value={pl.id}>
                {p.name} — {pl.label} (৳{pl.price})
              </option>
            ))
          )}
        </select>
        {counts && (
          <p className="mt-3 text-sm">
            <span className="font-extrabold text-emerald-600">{counts.available} available</span>
            {" · "}
            <span className="font-semibold text-muted">{counts.sold} sold</span>
          </p>
        )}

        <label className={`${labelCls} mt-5`}>ADD KEYS (ONE PER LINE)</label>
        <textarea
          className={`${inputCls} min-h-28 font-mono`}
          value={paste}
          onChange={(e) => setPaste(e.target.value)}
          placeholder={"XXXX-XXXX-XXXX-XXXX\nYYYY-YYYY-YYYY-YYYY"}
        />
        <div className="mt-3 flex items-center gap-3">
          <button onClick={addKeys} className={btnPrimary}>Add Keys</button>
          {msg && <span className="text-sm font-semibold text-emerald-600">{msg}</span>}
        </div>
      </div>

      <div className={`${cardCls} overflow-x-auto p-0`}>
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="border-b border-line text-left text-xs text-muted">
              <th className="px-4 py-3">Key</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Added</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {keys.map((k) => (
              <tr key={k.id} className="border-b border-line/60 last:border-0">
                <td className="px-4 py-2.5 font-mono text-[13px]">{k.value}</td>
                <td className="px-4 py-2.5">
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${STATUS_STYLES[k.status] ?? ""}`}>{k.status}</span>
                </td>
                <td className="px-4 py-2.5 text-muted">{fmtDate(k.createdAt)}</td>
                <td className="px-4 py-2.5 text-right">
                  {k.status === "AVAILABLE" && (
                    <button onClick={() => deleteKey(k.id)} className="text-rose-500" aria-label="Delete key">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </td>
              </tr>
            ))}
            {keys.length === 0 && (
              <tr><td colSpan={4} className="px-4 py-6 text-center text-muted">No keys for this plan yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
