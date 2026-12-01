"use client";

import { useEffect, useState } from "react";
import { KeyRound, ShieldCheck, Copy, Check, RefreshCw, Mail, Inbox, ArrowLeft } from "lucide-react";

type Msg = {
  id: string;
  from: { address: string; name: string };
  subject: string;
  text?: string;
  html?: string;
  otp?: string | null;
  createdAt: string;
};

const THREE_MIN_MS = 180000;

export default function MailOtpPortal() {
  const [lookupId, setLookupId] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [email, setEmail] = useState("");
  const [token, setToken] = useState("");
  const [messages, setMessages] = useState<Msg[]>([]);
  useEffect(() => {
    const t = setInterval(() => {
      const cutoff = Date.now() - THREE_MIN_MS;
      setMessages((prev) => prev.filter((m) => new Date(m.createdAt).getTime() >= cutoff));
    }, 5000);
    return () => clearInterval(t);
  }, []);
  const [copied, setCopied] = useState(false);
  const [copiedPass, setCopiedPass] = useState(false);
  const [copiedOtp, setCopiedOtp] = useState<string | null>(null);
  const [myIds, setMyIds] = useState<{ id: string; label: string }[]>([]);

  const unlockById = async (raw: string) => {
    const clean = raw.trim().toUpperCase();
    if (!clean || busy) return;
    setBusy(true);
    setErr("");
    try {
      const r = await fetch("/api/temp-mail/mail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "verify_id", id: clean }),
      });
      const d = await r.json().catch(() => null);
      if (d?.success && d.address) {
        setEmail(d.address);
        setToken(`id|||${d.accessId || clean}`);
      } else {
        setErr(d?.error || "Invalid or Expired Mail ID");
      }
    } catch {
      setErr("Network error, please try again.");
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const idParam = params.get("id");
    const shareParam = params.get("share");
    if (idParam) {
      setLookupId(idParam.toUpperCase());
      void unlockById(idParam);
      return;
    }
    if (shareParam) {
      setBusy(true);
      fetch("/api/temp-mail/mail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "verify_share", token: shareParam }),
      })
        .then((r) => r.json())
        .then((d) => {
          if (d?.success && d.address) {
            setEmail(d.address);
            setToken(`shared|||${shareParam}`);
          } else {
            setErr(d?.error || "Share link expired");
          }
        })
        .catch(() => setErr("Could not load shared inbox"))
        .finally(() => setBusy(false));
      return;
    }
    fetch("/api/temp-mail/my-ids", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (Array.isArray(d?.ids)) setMyIds(d.ids); })
      .catch(() => {});
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchInbox = async () => {
    if (!token) return;
    try {
      const r = await fetch("/api/temp-mail/mail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "messages", token }),
      });
      const d = await r.json().catch(() => null);
      if (d?.success && Array.isArray(d.messages)) {
        setMessages(d.messages);
      }
    } catch {}
  };

  useEffect(() => {
    if (!token) return;
    void fetchInbox();
    const t = setInterval(() => void fetchInbox(), 5000);
    return () => clearInterval(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  if (!email) {
    return (
      <div className="mx-auto max-w-md py-6">
        <div className="rounded-[28px] bg-gradient-to-br from-fuchsia-500 via-purple-500 to-indigo-500 p-[2px] shadow-2xl">
          <div className="rounded-[26px] bg-white p-6 text-center space-y-5">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#fbe7f8] px-3 py-1 text-[10px] font-extrabold tracking-widest text-magenta">
              <ShieldCheck className="h-3.5 w-3.5" />
              LIVE OTP VAULT · 24/7 ACCESS
            </div>
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl btn-gradient text-white shadow-lg">
              <KeyRound className="h-8 w-8" />
            </div>
            <div>
              <h1 className="text-2xl font-black tracking-tight text-ink">
                MAIL <span className="text-magenta">OTP ACCESS</span>
              </h1>
              <p className="mt-1 text-xs text-muted">
                আপনার কেনা ১৬ অক্ষরের Mail ID লিখে সরাসরি লাইভ OTP ইনবক্স খুলুন
              </p>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void unlockById(lookupId);
              }}
              className="space-y-3"
            >
              <div className="relative">
                <input
                  type="text"
                  value={lookupId}
                  onChange={(e) => setLookupId(e.target.value.toUpperCase())}
                  placeholder="SK2632D2C001714E"
                  required
                  className="w-full rounded-2xl border-2 border-line bg-lav-soft py-3.5 pl-4 pr-16 text-center font-mono text-sm font-extrabold uppercase tracking-wider text-ink outline-none focus:border-magenta"
                />
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      const txt = await navigator.clipboard.readText();
                      if (txt) setLookupId(txt.trim().toUpperCase());
                    } catch {}
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl border border-line bg-white px-2.5 py-1.5 text-[10px] font-extrabold text-magenta shadow-xs"
                >
                  Paste
                </button>
              </div>
              {err && (
                <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-600">{err}</p>
              )}
              <button
                type="submit"
                disabled={busy || !lookupId.trim()}
                className="btn-gradient w-full rounded-2xl py-3.5 text-sm font-extrabold text-white shadow-lg transition active:scale-[0.98] disabled:opacity-50"
              >
                {busy ? "Verifying ID..." : "Unlock OTP Inbox"}
              </button>
            </form>

            {myIds.length > 0 && (
              <div className="border-t border-line pt-4 text-left">
                <p className="mb-2 text-[10px] font-extrabold tracking-widest text-muted">
                  YOUR PURCHASED MAIL IDS
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {myIds.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setLookupId(m.id);
                        void unlockById(m.id);
                      }}
                      className="rounded-xl border border-magenta/30 bg-[#fbe7f8] px-3 py-1.5 font-mono text-[11px] font-extrabold text-magenta transition hover:scale-[1.02]"
                    >
                      {m.id}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="flex items-center justify-between gap-2 rounded-2xl border border-line bg-white p-4 card-shadow">
        <button
          type="button"
          onClick={() => {
            setEmail("");
            setToken("");
            setMessages([]);
            setErr("");
          }}
          className="inline-flex items-center gap-1.5 rounded-xl bg-lav-soft px-3 py-2 text-xs font-bold text-ink hover:text-magenta"
        >
          <ArrowLeft className="h-4 w-4" />
          Change ID
        </button>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-600">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          Live OTP
        </span>
      </div>

      <div className="rounded-[22px] border border-line bg-white p-4 card-shadow space-y-3">
        <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-lav-soft px-4 py-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Mail className="h-5 w-5 shrink-0 text-magenta" />
            <span className="truncate font-mono text-sm font-bold text-ink select-all">{email}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText(email);
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            }}
            className="btn-gradient inline-flex shrink-0 items-center gap-1 rounded-xl px-3.5 py-2 text-xs font-extrabold text-white"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-lav-soft px-4 py-2.5">
          <div className="flex items-center gap-2 min-w-0">
            <KeyRound className="h-4 w-4 shrink-0 text-magenta" />
            <span className="text-[11px] font-bold text-muted">Password:</span>
            <span className="truncate font-mono text-xs font-extrabold text-ink select-all">skmodzofc</span>
          </div>
          <button
            type="button"
            onClick={() => {
              navigator.clipboard.writeText("skmodzofc");
              setCopiedPass(true);
              setTimeout(() => setCopiedPass(false), 1500);
            }}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-magenta/30 bg-[#fbe7f8] px-2.5 py-1 text-[11px] font-extrabold text-magenta"
          >
            {copiedPass ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            {copiedPass ? "Copied" : "Copy"}
          </button>
        </div>
        <button
          type="button"
          onClick={() => void fetchInbox()}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Refresh Inbox
        </button>
      </div>

      <div className="overflow-hidden rounded-[22px] border border-line bg-white card-shadow">
        <div className="flex items-center justify-between border-b border-line bg-[#fbe7f8] px-4 py-3">
          <span className="flex items-center gap-2 text-sm font-extrabold text-ink">
            <Inbox className="h-4 w-4 text-magenta" />
            Latest OTP ({messages.length})
          </span>
          <span className="text-[11px] text-muted">Auto-syncing 5s</span>
        </div>

        {messages.length === 0 ? (
          <div className="p-10 text-center text-xs text-muted">
            <Mail className="mx-auto mb-2 h-8 w-8 opacity-40" />
            এখনো কোনো লেটেস্ট OTP আসেনি...
          </div>
        ) : (
          <div className="divide-y divide-line">
            {messages.map((m) => (
              <div key={m.id} className="space-y-3 p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-extrabold text-ink">{m.subject}</p>
                    <p className="text-[11px] text-muted">{m.from.name || m.from.address}</p>
                  </div>
                  {m.otp && (
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(m.otp || "");
                        setCopiedOtp(m.id);
                        setTimeout(() => setCopiedOtp(null), 1500);
                      }}
                      className="btn-gradient inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-sm font-black text-white shadow"
                    >
                      {m.otp}
                      {copiedOtp === m.id ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    </button>
                  )}
                </div>
                {m.text && (
                  <pre className="whitespace-pre-wrap rounded-xl bg-lav-soft p-3 text-xs text-ink-soft font-sans">
                    {m.text}
                  </pre>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
