"use client";

import { useState } from "react";
import { X } from "lucide-react";

const CHIPS = [200, 500, 1000, 2000, 5000, 10000];

export default function AddMoneyModal({ binanceId }: { binanceId: string }) {
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState("500");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const proceed = async () => {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/wallet/deposit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: Number(amount) }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Deposit failed. Please try again.");
        return;
      }
      if (data.paymentUrl) window.location.href = data.paymentUrl;
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="btn-gradient rounded-full px-5 py-2 text-sm font-bold"
      >
        + ADD MONEY
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-[2px]"
          onClick={() => setOpen(false)}
        >
          <div
            className="modal-pop w-full max-w-md rounded-[24px] bg-white p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-extrabold">Add Money</h3>
                <p className="mt-0.5 text-sm text-muted">
                  Top up your wallet securely using bKash, Nagad or Binance.
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="grid h-9 w-9 place-items-center rounded-full bg-lav-soft hover:text-magenta"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <label className="mt-5 block text-[11px] font-bold tracking-[0.18em] text-magenta">
              DEPOSIT AMOUNT (BDT)
            </label>
            <input
              type="number"
              min={10}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-1.5 w-full rounded-2xl border border-line bg-lav-soft/50 px-4 py-3 text-2xl font-extrabold outline-none focus:border-magenta"
            />
            <div className="mt-3 flex flex-wrap gap-2">
              {CHIPS.map((c) => (
                <button
                  key={c}
                  onClick={() => setAmount(String(c))}
                  className={`rounded-full px-4 py-1.5 text-sm font-bold ${
                    amount === String(c)
                      ? "btn-gradient"
                      : "bg-lav-soft text-ink-soft hover:text-magenta"
                  }`}
                >
                  {c.toLocaleString("en-US")}
                </button>
              ))}
            </div>

            {error && (
              <p className="mt-4 rounded-xl bg-rose-50 px-3 py-2 text-sm font-medium text-rose-600">
                {error}
              </p>
            )}
            {binanceId && (
              <p className="mt-3 rounded-xl bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-700">
                Manual Binance deposit — Binance ID:{" "}
                <span className="font-bold">{binanceId}</span>. Send the amount
                and message the admin with your transaction ID.
              </p>
            )}

            <button
              onClick={proceed}
              disabled={busy}
              className="btn-gradient mt-5 w-full rounded-full py-3 font-extrabold disabled:opacity-60"
            >
              {busy ? "PROCESSING..." : "PROCEED TO PAYMENT"}
            </button>

            <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted">
              Supported:
              <span className="rounded-md bg-[#e2136e] px-2 py-0.5 font-bold text-white">bKash</span>
              <span className="rounded-md bg-[#f6921e] px-2 py-0.5 font-bold text-white">Nagad</span>
              <span className="rounded-md bg-[#f0b90b] px-2 py-0.5 font-bold text-ink">Binance</span>
            </p>
          </div>
        </div>
      )}
    </>
  );
}
