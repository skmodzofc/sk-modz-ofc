"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, Loader2 } from "lucide-react";

export default function ActivateForm() {
  const router = useRouter();
  const [key, setKey] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit() {
    if (!key.trim() || busy) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/license/activate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Activation failed.");
      router.push("/");
      router.refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Activation failed.");
      setBusy(false);
    }
  }

  return (
    <div className="mt-6">
      <label className="mb-1.5 block text-[11px] font-bold tracking-[0.18em] text-magenta">
        ACTIVATION KEY
      </label>
      <input
        value={key}
        onChange={(e) => setKey(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submit()}
        placeholder="SK MODZ OFC-XXXXXX-XXXXXX-XXXXXX"
        autoComplete="off"
        spellCheck={false}
        className="w-full rounded-xl border border-line bg-lav-soft/50 px-4 py-3 text-center font-mono text-sm font-bold uppercase tracking-wider text-ink outline-none focus:border-magenta"
      />
      {error && (
        <p className="mt-3 rounded-xl bg-rose-50 px-4 py-2.5 text-center text-sm font-semibold text-rose-600">
          {error}
        </p>
      )}
      <button
        onClick={submit}
        disabled={busy || !key.trim()}
        className="btn-gradient mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-extrabold uppercase tracking-wide disabled:opacity-50"
      >
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
        Activate Website
      </button>
    </div>
  );
}
