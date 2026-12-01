"use client";

import { useState } from "react";
import { ShieldCheck, ClipboardPaste, CheckCircle2 } from "lucide-react";

export type ResetProduct = { id: number; name: string };

export default function ResetKeyForm({
  products,
}: {
  products: ResetProduct[];
}) {
  const [productId, setProductId] = useState<number>(products[0]?.id ?? 0);
  const [key, setKey] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const paste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) setKey(text.trim());
    } catch {
      /* clipboard permission unavailable — user can paste manually */
    }
  };

  const submit = async () => {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/reset-key", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, key: key.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Reset failed. Please try again.");
        return;
      }
      setDone(true);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  if (products.length === 0) {
    return (
      <p className="rounded-[24px] border-2 border-dashed border-line bg-white/60 px-6 py-10 text-center text-sm text-muted">
        No product currently supports key reset.
      </p>
    );
  }

  if (done) {
    return (
      <div className="card-shadow rounded-[24px] bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-online" />
        <h2 className="mt-3 text-lg font-extrabold">Reset Successful!</h2>
        <p className="mx-auto mt-1.5 max-w-sm text-sm leading-relaxed text-muted">
          Your license key has been unbound from the previous device. You can
          now activate it on your new device.
        </p>
        <button
          onClick={() => {
            setDone(false);
            setKey("");
          }}
          className="btn-gradient mt-5 rounded-full px-6 py-2.5 text-sm font-bold"
        >
          RESET ANOTHER KEY
        </button>
      </div>
    );
  }

  return (
    <div className="card-shadow rounded-[24px] bg-white p-6 sm:p-7">
      <label className="block text-[11px] font-bold tracking-[0.18em] text-ink-soft">
        SELECT PRODUCT / VENDOR<span className="text-offline">*</span>
      </label>
      <div className="relative mt-1.5">
        <select
          value={productId}
          onChange={(e) => setProductId(Number(e.target.value))}
          className="w-full appearance-none rounded-2xl border border-line bg-lav-soft/50 px-4 py-3 pr-10 font-bold outline-none focus:border-magenta"
        >
          {products.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-4 top-1/2 flex -translate-y-1/2 items-center gap-1.5 text-[11px] font-bold text-online">
          <span className="h-2 w-2 rounded-full bg-online" />
          ONLINE
        </span>
      </div>

      <label className="mt-5 block text-[11px] font-bold tracking-[0.18em] text-ink-soft">
        LICENSE KEY<span className="text-offline">*</span>
      </label>
      <div className="relative mt-1.5">
        <input
          value={key}
          onChange={(e) => setKey(e.target.value)}
          placeholder="Enter your purchased license key (e.g. AMHK-XXXX-XXXX-XXXX)"
          className="w-full rounded-2xl border border-line bg-lav-soft/50 px-4 py-3 pr-28 font-mono text-sm outline-none focus:border-magenta"
        />
        <button
          onClick={paste}
          className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1.5 rounded-full bg-lav px-3.5 py-1.5 text-xs font-bold text-magenta"
        >
          <ClipboardPaste className="h-3.5 w-3.5" />
          Paste Key
        </button>
      </div>

      {error && (
        <p className="mt-4 rounded-xl bg-rose-50 px-3 py-2 text-sm font-medium text-rose-600">
          {error}
        </p>
      )}

      <button
        onClick={submit}
        disabled={busy || key.trim().length < 4}
        className="btn-gradient mt-6 w-full rounded-full py-3.5 font-extrabold disabled:opacity-50"
      >
        {busy ? "VERIFYING..." : "RESET KEY (UNBIND DEVICE)"}
      </button>

      <div className="mt-6 flex gap-3 rounded-2xl bg-lav-soft px-4 py-3.5">
        <ShieldCheck className="h-6 w-6 shrink-0 text-magenta" />
        <p className="text-xs leading-relaxed text-ink-soft">
          <span className="font-extrabold">Verification Rule</span> — Key reset
          is protected by vendor-side verification. Unofficial or 3rd-party
          keys will be automatically rejected.
        </p>
      </div>
    </div>
  );
}
