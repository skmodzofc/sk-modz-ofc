"use client";

import { useEffect, useState } from "react";
import { Trash2, RefreshCw, Copy, Check } from "lucide-react";
import { api, cardCls } from "./shared";

type Coupon = {
  id: number;
  code: string;
  type: string;
  value: number;
  maxUses: number;
  usedCount: number;
  active: boolean;
};

function gen6DigitCode() {
  const chars = "0123456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  let s = "";
  for (let i = 0; i < 4; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return "SKMODZOFC-" + s;
}

export default function CouponsTab() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [code, setCode] = useState(() => gen6DigitCode());
  const [type, setType] = useState<"PERCENT" | "FIXED">("PERCENT");
  const [value, setValue] = useState("10");
  const [customPct, setCustomPct] = useState(false);
  const [maxUses, setMaxUses] = useState("0");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const load = () => {
    api<{ coupons: Coupon[] }>("/api/admin/coupons")
      .then((d) => setCoupons(d.coupons))
      .catch((e) => setErr(e.message));
  };

  useEffect(() => {
    load();
  }, []);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    setMsg("");
    const finalCode = code.trim().toUpperCase() || gen6DigitCode();
    try {
      await api("/api/admin/coupons", {
        method: "POST",
        body: {
          code: finalCode,
          type,
          value: Number(value),
          maxUses: Number(maxUses),
        },
      });
      setMsg(`Coupon ${finalCode} created!`);
      setCode(gen6DigitCode());
      load();
    } catch (e) {
      setErr((e as Error).message);
      setCode(gen6DigitCode());
    }
  };

  const toggle = async (c: Coupon) => {
    await api("/api/admin/coupons", {
      method: "PATCH",
      body: { id: c.id, active: !c.active },
    });
    load();
  };

  const remove = async (id: number) => {
    await api("/api/admin/coupons", {
      method: "DELETE",
      body: { id },
    });
    load();
  };

  const copyCode = async (c: Coupon) => {
    try {
      await navigator.clipboard.writeText(c.code);
      setCopiedId(c.id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={create} className={cardCls}>
        <h3 className="font-extrabold">Generate Coupon Code</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex gap-1.5">
            <input
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="6-Digit Code"
              required
              className="w-full rounded-xl border border-line px-3 py-2 font-mono text-sm font-bold uppercase outline-none focus:border-magenta"
            />
            <button
              type="button"
              onClick={() => setCode(gen6DigitCode())}
              title="Generate new 6-digit code"
              className="grid shrink-0 place-items-center rounded-xl border border-line bg-lav-soft px-3 text-magenta hover:border-magenta"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          </div>

          <select
            value={type}
            onChange={(e) => setType(e.target.value as "PERCENT" | "FIXED")}
            className="rounded-xl border border-line px-3 py-2 text-sm outline-none focus:border-magenta"
          >
            <option value="PERCENT">Percentage (%)</option>
            <option value="FIXED">Fixed Amount (৳)</option>
          </select>

          {type === "PERCENT" ? (
            <div className="space-y-1.5">
              <select
                value={customPct ? "custom" : (["5", "10", "15", "20", "25", "30", "40", "50", "75"].includes(value) ? value : "custom")}
                onChange={(e) => {
                  if (e.target.value === "custom") {
                    setCustomPct(true);
                  } else {
                    setCustomPct(false);
                    setValue(e.target.value);
                  }
                }}
                className="w-full rounded-xl border border-line px-3 py-2 text-sm font-bold outline-none focus:border-magenta"
              >
                <option value="5">5% Discount</option>
                <option value="10">10% Discount</option>
                <option value="15">15% Discount</option>
                <option value="20">20% Discount</option>
                <option value="25">25% Discount</option>
                <option value="30">30% Discount</option>
                <option value="40">40% Discount</option>
                <option value="50">50% Discount</option>
                <option value="75">75% Discount</option>
                <option value="custom">Custom %</option>
              </select>
              {customPct && (
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  placeholder="Enter Custom % (e.g. 85)"
                  required
                  className="w-full rounded-xl border border-magenta px-3 py-2 text-sm font-bold outline-none"
                />
              )}
            </div>
          ) : (
            <input
              type="number"
              min="1"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="Discount Amount (৳)"
              required
              className="rounded-xl border border-line px-3 py-2 text-sm outline-none focus:border-magenta"
            />
          )}

          <div>
            <input
              type="number"
              min="0"
              value={maxUses}
              onChange={(e) => setMaxUses(e.target.value)}
              placeholder="Max Users (0 = Unlimited)"
              className="w-full rounded-xl border border-line px-3 py-2 text-sm outline-none focus:border-magenta"
            />
            <div className="mt-1.5 flex flex-wrap gap-1">
              {[
                { label: "10 Users", val: "10" },
                { label: "25 Users", val: "25" },
                { label: "50 Users", val: "50" },
                { label: "Unlimited", val: "0" },
              ].map((p) => (
                <button
                  key={p.val}
                  type="button"
                  onClick={() => setMaxUses(p.val)}
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold transition ${
                    maxUses === p.val
                      ? "bg-magenta text-white"
                      : "bg-lav-soft text-ink-soft hover:text-magenta"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        {err && <p className="mt-2 text-xs font-semibold text-rose-600">{err}</p>}
        {msg && <p className="mt-2 text-xs font-semibold text-online">{msg}</p>}
        <button type="submit" className="btn-gradient mt-4 rounded-full px-5 py-2 text-sm font-bold">
          Generate &amp; Add Coupon
        </button>
      </form>

      <div className={`${cardCls} overflow-x-auto p-0`}>
        <table className="w-full min-w-[520px] text-sm">
          <thead>
            <tr className="border-b border-line text-left text-xs text-muted">
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Discount</th>
              <th className="px-4 py-3">Used</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody>
            {coupons.map((c) => (
              <tr key={c.id} className="border-b border-line/60 last:border-0">
                <td className="px-4 py-2.5 font-mono font-bold">
                  <span className="inline-flex items-center gap-2">
                    {c.code}
                    <button
                      type="button"
                      onClick={() => copyCode(c)}
                      className="text-muted hover:text-magenta"
                      title="Copy code"
                    >
                      {copiedId === c.id ? (
                        <Check className="h-3.5 w-3.5 text-online" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </span>
                </td>
                <td className="px-4 py-2.5 font-bold text-magenta">
                  {c.type === "PERCENT" ? `${c.value}%` : `৳${c.value}`}
                </td>
                <td className="px-4 py-2.5">
                  <span className="font-bold">{c.usedCount} / {c.maxUses === 0 ? "∞" : c.maxUses}</span>
                  {c.maxUses > 0 && (
                    <span className={`ml-1.5 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      c.usedCount >= c.maxUses
                        ? "bg-rose-100 text-rose-700"
                        : "bg-emerald-100 text-emerald-700"
                    }`}>
                      {c.usedCount >= c.maxUses ? "Limit Reached" : `${c.maxUses - c.usedCount} left`}
                    </span>
                  )}
                </td>
                <td className="px-4 py-2.5">
                  <button
                    onClick={() => toggle(c)}
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      c.active ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                    }`}
                  >
                    {c.active ? "Active" : "Disabled"}
                  </button>
                </td>
                <td className="px-4 py-2.5">
                  <button onClick={() => remove(c.id)} className="text-rose-500 hover:text-rose-700">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
            {coupons.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-muted">
                  No coupons yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
