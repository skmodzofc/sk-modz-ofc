// @ts-nocheck
"use client";
import { useEffect, useState } from "react";

export default function KeyGeneratorTab() {
  const [keys, setKeys] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const [maxDevices, setMaxDevices] = useState<number>(1);
  const [days, setDays] = useState<number>(30);
  const [count, setCount] = useState<number>(1);
  const [customKey, setCustomKey] = useState("");
  const [note, setNote] = useState("");

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [copiedId, setCopiedId] = useState("");
  const [showApi, setShowApi] = useState(false);
  const [msg, setMsg] = useState("");

  async function load() {
    setLoading(true);
    try {
      const r = await fetch("/api/admin/app-keys");
      const d = await r.json();
      setKeys(d.keys || []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function callApi(payload: any, toast?: string) {
    setBusy(true);
    setMsg("");
    try {
      const r = await fetch("/api/admin/app-keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || "Failed");
      if (d.keys) setKeys(d.keys);
      if (toast) setMsg(toast);
    } catch (e: any) {
      setMsg("❌ " + (e?.message || "Error"));
    } finally {
      setBusy(false);
    }
  }

  function copyText(id: string, val: string) {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(""), 1600);
  }

  const now = Date.now();
  const isExpired = (k: any) => k.expiresAt && new Date(k.expiresAt).getTime() < now;

  const filtered = keys.filter((k) => {
    const q = search.trim().toLowerCase();
    if (q && !String(k.key).toLowerCase().includes(q) && !String(k.note || "").toLowerCase().includes(q)) return false;
    if (filter === "ACTIVE") return k.status !== "BANNED" && !isExpired(k);
    if (filter === "SINGLE") return Number(k.maxDevices) === 1;
    if (filter === "UNLIMITED") return Number(k.maxDevices) === 0;
    if (filter === "EXPIRED") return isExpired(k);
    if (filter === "BANNED") return k.status === "BANNED";
    return true;
  });

  const stats = {
    total: keys.length,
    active: keys.filter((k) => k.status !== "BANNED" && !isExpired(k)).length,
    single: keys.filter((k) => Number(k.maxDevices) === 1).length,
    unlimited: keys.filter((k) => Number(k.maxDevices) === 0).length,
  };

  return (
    <div className="space-y-4 text-slate-800">
      {/* Stats Row */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-purple-100 bg-white p-3.5 shadow-sm">
          <div className="text-[11px] font-semibold text-slate-500">Total Keys</div>
          <div className="mt-1 text-2xl font-extrabold text-slate-900">{stats.total}</div>
        </div>
        <div className="rounded-2xl border border-emerald-100 bg-white p-3.5 shadow-sm">
          <div className="text-[11px] font-semibold text-emerald-600">Active Keys</div>
          <div className="mt-1 text-2xl font-extrabold text-emerald-700">{stats.active}</div>
        </div>
        <div className="rounded-2xl border border-indigo-100 bg-white p-3.5 shadow-sm">
          <div className="text-[11px] font-semibold text-indigo-600">1 Device Login</div>
          <div className="mt-1 text-2xl font-extrabold text-indigo-700">{stats.single}</div>
        </div>
        <div className="rounded-2xl border border-fuchsia-100 bg-white p-3.5 shadow-sm">
          <div className="text-[11px] font-semibold text-fuchsia-600">Unlimited Device</div>
          <div className="mt-1 text-2xl font-extrabold text-fuchsia-700">{stats.unlimited}</div>
        </div>
      </div>

      {/* Key Generator Card */}
      <div className="rounded-2xl border border-purple-200/80 bg-white p-4 shadow-sm">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">🔑 Sketchware Pro Key Generator</h2>
            <p className="text-xs text-slate-500">অ্যাপের লগইন পাসওয়ার্ড তৈরি, ডিভাইস লিমিট ও রিসেট কন্ট্রোল করুন</p>
          </div>
          <button
            type="button"
            onClick={() => setShowApi(!showApi)}
            className="rounded-xl border border-purple-200 bg-purple-50 px-3 py-1.5 text-xs font-bold text-purple-700 hover:bg-purple-100"
          >
            {showApi ? "Hide Sketchware API" : "📱 Sketchware Pro API"}
          </button>
        </div>

        {showApi && (
          <div className="mb-4 rounded-xl border border-indigo-200 bg-indigo-50/70 p-3 text-xs text-slate-700">
            <div className="font-bold text-indigo-900">Sketchware Pro RequestNetwork URL (GET বা POST):</div>
            <div className="mt-1.5 flex items-center justify-between gap-2 rounded-lg border border-indigo-200 bg-white px-3 py-2">
              <code className="truncate font-mono text-[11px] text-indigo-700">
                https://skmodz.com/api/app-auth/login?key=YOUR_KEY&amp;hwid=DEVICE_ID
              </code>
              <button
                type="button"
                onClick={() => copyText("apiurl", "https://skmodz.com/api/app-auth/login?key=YOUR_KEY&hwid=DEVICE_ID")}
                className="shrink-0 rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-bold text-white"
              >
                {copiedId === "apiurl" ? "✓ Copied" : "Copy"}
              </button>
            </div>
            <div className="mt-1.5 text-[11px] text-slate-600">
              রেসপন্স: <code className="font-mono text-emerald-700">{"{'ok':true,'status':'SUCCESS'}"}</code>
            </div>
          </div>
        )}

        <div className="grid gap-3 sm:grid-cols-2">
          {/* Device Mode */}
          <div>
            <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">Device Login Mode</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setMaxDevices(1)}
                className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                  maxDevices === 1
                    ? "border-purple-600 bg-purple-600 text-white shadow"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                📱 1 Device Only
              </button>
              <button
                type="button"
                onClick={() => setMaxDevices(0)}
                className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                  maxDevices === 0
                    ? "border-fuchsia-600 bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                ♾️ Unlimited Devices
              </button>
            </div>
          </div>

          {/* Expiry */}
          <div>
            <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">Validity / Expiry</label>
            <div className="flex flex-wrap gap-1.5">
              {[
                { label: "1 Day", v: 1 },
                { label: "7 Days", v: 7 },
                { label: "30 Days", v: 30 },
                { label: "1 Year", v: 365 },
                { label: "Lifetime", v: 0 },
              ].map((d) => (
                <button
                  key={d.v}
                  type="button"
                  onClick={() => setDays(d.v)}
                  className={`rounded-xl border px-2.5 py-1.5 text-xs font-bold transition ${
                    days === d.v
                      ? "border-purple-600 bg-purple-100 text-purple-800"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          {/* Custom Key + Count */}
          <div>
            <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">Custom Password / Key (Optional)</label>
            <input
              value={customKey}
              onChange={(e) => setCustomKey(e.target.value)}
              placeholder="ফাঁকা রাখলে অটো SK-XXXX-XXXX হবে"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 focus:border-purple-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-2">
              <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">Customer / Note</label>
              <input
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="যেমন: VIP User"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:border-purple-500 focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase text-slate-500">Quantity</label>
              <select
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2 py-2 text-xs font-bold text-slate-800 focus:border-purple-500 focus:outline-none"
              >
                {[1, 3, 5, 10, 20].map((n) => (
                  <option key={n} value={n}>{n}x</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              callApi({ action: "create", maxDevices, days, count, customKey, note }, "✅ নতুন Key তৈরি হয়েছে!");
              setCustomKey("");
            }}
            className="rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-md shadow-purple-500/25 transition hover:opacity-95 disabled:opacity-50"
          >
            {busy ? "Generating..." : `⚡ Generate ${count > 1 ? count + " Keys" : "Key"}`}
          </button>
          {msg && <span className="text-xs font-bold text-purple-700">{msg}</span>}
        </div>
      </div>

      {/* Keys List */}
      <div className="rounded-2xl border border-purple-100 bg-white p-4 shadow-sm">
        <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="🔍 Key বা নাম দিয়ে খুঁজুন..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 focus:border-purple-500 focus:bg-white focus:outline-none sm:max-w-xs"
          />
          <div className="flex flex-wrap gap-1.5">
            {["ALL", "ACTIVE", "SINGLE", "UNLIMITED", "EXPIRED", "BANNED"].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  filter === f ? "bg-purple-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="py-8 text-center text-xs text-slate-400">Loading keys...</div>
        ) : filtered.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-400">কোনো Key পাওয়া যায়নি।</div>
        ) : (
          <div className="space-y-2.5">
            {filtered.map((k) => {
              const exp = isExpired(k);
              const devCount = Array.isArray(k.devices) ? k.devices.length : 0;
              const isUnlim = Number(k.maxDevices) === 0;
              return (
                <div key={k.id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 transition hover:border-purple-300">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <code className="rounded-lg border border-purple-200 bg-white px-2.5 py-1 font-mono text-xs font-extrabold text-purple-800">
                        {k.key}
                      </code>
                      <button
                        type="button"
                        onClick={() => copyText(k.id, k.key)}
                        className="rounded-lg bg-purple-100 px-2 py-1 text-[10px] font-bold text-purple-700 hover:bg-purple-200"
                      >
                        {copiedId === k.id ? "✓ Copied" : "Copy"}
                      </button>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        isUnlim ? "bg-fuchsia-100 text-fuchsia-700" : "bg-indigo-100 text-indigo-700"
                      }`}>
                        {isUnlim ? `♾️ Unlimited (${devCount})` : `📱 1 Device (${devCount}/1)`}
                      </span>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        k.status === "BANNED"
                          ? "bg-rose-100 text-rose-700"
                          : exp
                          ? "bg-amber-100 text-amber-700"
                          : "bg-emerald-100 text-emerald-700"
                      }`}>
                        {k.status === "BANNED" ? "BANNED" : exp ? "EXPIRED" : "ACTIVE"}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {k.note ? <strong className="mr-2 text-slate-700">{k.note}</strong> : null}
                      {k.expiresAt ? `Exp: ${String(k.expiresAt).slice(0, 10)}` : "Lifetime"}
                    </div>
                  </div>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => callApi({ action: "reset_device", id: k.id }, "🔄 Device HWID রিসেট হয়েছে!")}
                      className="rounded-lg border border-indigo-200 bg-white px-2.5 py-1 text-[11px] font-bold text-indigo-700 hover:bg-indigo-50"
                    >
                      🔄 Reset Device
                    </button>
                    <button
                      type="button"
                      onClick={() => callApi({ action: "reset_password", id: k.id }, "🔑 নতুন পাসওয়ার্ড রিসেট হয়েছে!")}
                      className="rounded-lg border border-purple-200 bg-white px-2.5 py-1 text-[11px] font-bold text-purple-700 hover:bg-purple-50"
                    >
                      🔑 Reset Password
                    </button>
                    <button
                      type="button"
                      onClick={() => callApi({ action: "extend", id: k.id, days: 30 }, "⏳ +30 দিন বাড়ানো হয়েছে!")}
                      className="rounded-lg border border-emerald-200 bg-white px-2.5 py-1 text-[11px] font-bold text-emerald-700 hover:bg-emerald-50"
                    >
                      ⏳ +30d
                    </button>
                    <button
                      type="button"
                      onClick={() => callApi({ action: "toggle_status", id: k.id })}
                      className="rounded-lg border border-amber-200 bg-white px-2.5 py-1 text-[11px] font-bold text-amber-700 hover:bg-amber-50"
                    >
                      {k.status === "BANNED" ? "✅ Unban" : "🚫 Ban"}
                    </button>
                    <button
                      type="button"
                      onClick={() => callApi({ action: "delete", id: k.id }, "🗑️ ডিলিট হয়েছে")}
                      className="rounded-lg border border-rose-200 bg-white px-2.5 py-1 text-[11px] font-bold text-rose-700 hover:bg-rose-50"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
