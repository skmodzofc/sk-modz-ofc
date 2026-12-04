"use client";

import { useCallback, useEffect, useState } from "react";
import { Trash2 } from "lucide-react";
import { api, btnGhost, cardCls, STATUS_STYLES, fmtDate } from "./shared";

type Order = {
  id: number; date: string; userEmail: string; userName: string;
  productName: string; planLabel: string; amount: number;
  method: string; status: string; licenseKey: string | null; pspServer?: number;
};

const FILTERS = ["", "PENDING", "PAID", "DELIVERED", "FAILED"];

export default function OrdersTab() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState("");
  const [msg, setMsg] = useState("");

  const load = useCallback(() => {
    api<{ orders: Order[] }>(`/api/admin/orders${filter ? `?status=${filter}` : ""}`)
      .then((d) => setOrders(d.orders))
      .catch(() => null);
  }, [filter]);
  useEffect(load, [load]);

  const fulfill = async (id: number) => {
    setMsg("");
    try {
      const d = await api<{ licenseKey: string }>(`/api/admin/orders/${id}/fulfill`, { method: "POST" });
      setMsg(`Order #${id} delivered: ${d.licenseKey}`);
      load();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Fulfil failed");
    }
  };

  const remove = async (id: number) => {
    setMsg("");
    try {
      await api("/api/admin/orders", { method: "DELETE", body: { id } });
      setMsg(`Order #${id} deleted.`);
      load();
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Delete failed");
    }
  };

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f || "ALL"}
            onClick={() => setFilter(f)}
            className={`rounded-full px-4 py-1.5 text-xs font-bold ${filter === f ? "btn-gradient" : "bg-white card-shadow hover:text-magenta"}`}
          >
            {f || "ALL"}
          </button>
        ))}
        {msg && <span className="ml-2 text-sm font-semibold text-emerald-600">{msg}</span>}
      </div>

      <div className={`${cardCls} overflow-x-auto p-0`}>
        <table className="w-full min-w-[780px] text-sm">
          <thead>
            <tr className="border-b border-line text-left text-xs text-muted">
              <th className="px-4 py-3">ID</th><th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Customer</th><th className="px-4 py-3">Item</th>
              <th className="px-4 py-3">Amount</th><th className="px-4 py-3">Method</th>
              <th className="px-4 py-3">Status</th><th className="px-4 py-3">Key / Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-b border-line/60 last:border-0">
                <td className="px-4 py-2.5">#{o.id}</td>
                <td className="px-4 py-2.5 whitespace-nowrap">{fmtDate(o.date)}</td>
                <td className="px-4 py-2.5">{o.userName}<span className="block text-xs text-muted">{o.userEmail}</span></td>
                <td className="px-4 py-2.5">{o.productName} — {o.planLabel}</td>
                <td className="px-4 py-2.5 font-bold">৳{o.amount}</td>
                <td className="px-4 py-2.5">{o.method}</td>
                <td className="px-4 py-2.5">
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${STATUS_STYLES[o.status] ?? ""}`}>{o.status}</span>
                </td>
                <td className="px-4 py-2.5">
                  <div className="flex items-center gap-2">
                    {o.licenseKey ? (
                      <><span className="font-mono text-xs">{o.licenseKey}</span>{o.pspServer && <span className="rounded-full bg-lav px-2 py-0.5 text-[10px] font-bold text-magenta">Srv {o.pspServer}</span>}<span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold text-amber-800">Delivery ID: #{100000 + o.id}</span></>
                    ) : o.status === "PAID" || o.status === "PENDING" ? (
                      <button onClick={() => fulfill(o.id)} className={btnGhost}>Deliver key</button>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                    <button
                      onClick={() => remove(o.id)}
                      title="Delete Order"
                      className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-rose-500 hover:bg-rose-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr><td colSpan={8} className="px-4 py-6 text-center text-muted">No orders found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
