// @ts-nocheck
"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function XiaomiTool({ stylesHtml, bodyHtml, scripts }: { stylesHtml: string; bodyHtml: string; scripts: string[] }) {
  const ranRef = useRef(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [modal, setModal] = useState<"create" | "delete" | null>(null);

  // Create Account Assistant State
  const [xmEmail, setXmEmail] = useState("");
  const [xmPass, setXmPass] = useState("");
  const [genLoading, setGenLoading] = useState(false);
  const [copied, setCopied] = useState("");
  const [inboxLoading, setInboxLoading] = useState(false);
  const [inboxMsgs, setInboxMsgs] = useState<any[]>([]);
  const [inboxErr, setInboxErr] = useState("");

  // Delete Account Confirmation State
  const [delConfirm, setDelConfirm] = useState(false);

  useEffect(() => {
    if (ranRef.current) return;
    ranRef.current = true;
    const loadScript = (src: string) =>
      new Promise<void>((resolve) => {
        if (document.querySelector(`script[src="${src}"]`)) return resolve();
        const s = document.createElement("script");
        s.src = src;
        s.onload = () => resolve();
        s.onerror = () => resolve();
        document.head.appendChild(s);
      });
    (async () => {
      await loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js");
      for (const code of scripts) {
        try { new Function(code)(); } catch (e) { console.error(e); }
      }
      document.dispatchEvent(new Event("DOMContentLoaded"));
      window.dispatchEvent(new Event("DOMContentLoaded"));
    })();
  }, [scripts]);

  function makeStrongPass() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
    let p = "Sk";
    for (let i = 0; i < 8; i++) p += chars[Math.floor(Math.random() * chars.length)];
    return p + "9";
  }

  async function generateXmCreds() {
    setGenLoading(true);
    setInboxErr("");
    try {
      const serialNumber = Math.floor(100 + Math.random() * 900);
      const r = await fetch("/api/temp-mail/mail", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "generate", serialNumber }),
      });
      const d = await r.json().catch(() => ({}));
      if (d?.address) {
        setXmEmail(d.address);
      } else {
        setXmEmail(`skmodz${serialNumber}@skmodz.pro`);
      }
      setXmPass(makeStrongPass());
      setInboxMsgs([]);
    } catch {
      setXmEmail(`skmodz${Math.floor(100 + Math.random() * 900)}@skmodz.pro`);
      setXmPass(makeStrongPass());
    } finally {
      setGenLoading(false);
    }
  }

  async function checkXmInbox() {
    if (!xmEmail) return;
    setInboxLoading(true);
    setInboxErr("");
    try {
      const r = await fetch(`/api/temp-mail/mail?address=${encodeURIComponent(xmEmail)}`);
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d?.error || "ইনবক্স চেক করা যায়নি");
      const list = d?.messages || d?.emails || d?.data || [];
      setInboxMsgs(Array.isArray(list) ? list : []);
    } catch (e: any) {
      setInboxErr(e?.message || "ইনবক্স লোড ব্যর্থ হয়েছে");
    } finally {
      setInboxLoading(false);
    }
  }

  function copyTxt(label: string, val: string) {
    if (!val) return;
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopied(label);
    setTimeout(() => setCopied(""), 1800);
  }

  return (
    <div className="min-h-screen bg-[#0c0d10] text-slate-100 antialiased">
      {/* Top Bar with 3-Line Menu + Back Button */}
      <div className="sticky top-0 z-40 flex items-center justify-between border-b border-white/10 bg-[#0b1538]/95 px-3 py-2 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open Tools Menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white transition hover:border-orange-400/60 hover:bg-white/20"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:border-orange-400/60 hover:bg-white/20"
          >
            ← Back to SK MODZ
          </Link>
        </div>
        <span className="text-[11px] font-semibold text-orange-400">SK Tools • Firmware Suite</span>
      </div>

      {/* Left Slide-Out 3-Line Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
          <aside className="relative z-10 flex h-full w-72 flex-col border-r border-white/15 bg-[#0f1324] p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <div className="text-sm font-extrabold text-white">SK Xiaomi Suite</div>
                <div className="text-[11px] text-slate-400">Account &amp; Firmware Tools</div>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg bg-white/10 px-2.5 py-1 text-xs font-bold text-slate-300 hover:bg-white/20"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setModal("create");
                  if (!xmEmail) generateXmCreds();
                }}
                className="flex w-full items-center gap-3 rounded-xl border border-orange-500/40 bg-gradient-to-r from-orange-500/20 to-amber-500/10 px-3.5 py-3 text-left transition hover:border-orange-400 hover:from-orange-500/30"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#ff5a00] text-base text-white shadow">➕</span>
                <div>
                  <div className="text-xs font-extrabold text-white">Xiaomi Account Create</div>
                  <div className="text-[10px] text-orange-200/80">@skmodz.pro মেইল ও পাসওয়ার্ডসহ তৈরি করুন</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setDelConfirm(false);
                  setModal("delete");
                }}
                className="flex w-full items-center gap-3 rounded-xl border border-rose-500/40 bg-gradient-to-r from-rose-500/20 to-red-500/10 px-3.5 py-3 text-left transition hover:border-rose-400 hover:from-rose-500/30"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-600 text-base text-white shadow">🗑️</span>
                <div>
                  <div className="text-xs font-extrabold text-white">Xiaomi Official Account Delete</div>
                  <div className="text-[10px] text-rose-200/80">Xiaomi অ্যাকাউন্ট স্থায়ীভাবে ডিলিট করুন</div>
                </div>
              </button>
            </div>

            <div className="mt-auto rounded-xl border border-white/10 bg-white/5 p-3 text-[11px] text-slate-400">
              সিকিউরিটি ও Captcha ভেরিফিকেশনের জন্য Xiaomi-র অফিশিয়াল পেজ নিরাপদ পপআপে ওপেন হবে।
            </div>
          </aside>
        </div>
      )}

      {/* Modal 1: Xiaomi Account Create */}
      {modal === "create" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md overflow-hidden rounded-2xl border border-orange-500/30 bg-[#12141e] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-[#ff5a00]/20 to-purple-600/20 px-4 py-3">
              <div>
                <h3 className="text-sm font-extrabold text-white">➕ Xiaomi Account Create</h3>
                <p className="text-[11px] text-slate-300">অটো ইমেইল, পাসওয়ার্ড ও লাইভ ভেরিফিকেশন ইনবক্স</p>
              </div>
              <button type="button" onClick={() => setModal(null)} className="rounded-lg bg-white/10 px-2.5 py-1 text-xs text-slate-300">✕</button>
            </div>

            <div className="space-y-3 p-4">
              <div className="rounded-xl border border-white/10 bg-[#0b0d14] p-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-400">Temp Email (@skmodz.pro)</span>
                  <button
                    type="button"
                    onClick={generateXmCreds}
                    disabled={genLoading}
                    className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-bold text-orange-300 hover:bg-white/20"
                  >
                    {genLoading ? "Generating..." : "🔄 New"}
                  </button>
                </div>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <code className="truncate text-xs font-bold text-emerald-400">{xmEmail || "..."}</code>
                  <button
                    type="button"
                    onClick={() => copyTxt("email", xmEmail)}
                    className="shrink-0 rounded-lg bg-emerald-500/20 px-2.5 py-1 text-[11px] font-bold text-emerald-300 hover:bg-emerald-500/30"
                  >
                    {copied === "email" ? "✓ Copied" : "Copy"}
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#0b0d14] p-3">
                <span className="text-[11px] font-semibold text-slate-400">Suggested Password (8–16 chars)</span>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <code className="truncate text-xs font-bold text-orange-300">{xmPass || "..."}</code>
                  <button
                    type="button"
                    onClick={() => copyTxt("pass", xmPass)}
                    className="shrink-0 rounded-lg bg-orange-500/20 px-2.5 py-1 text-[11px] font-bold text-orange-300 hover:bg-orange-500/30"
                  >
                    {copied === "pass" ? "✓ Copied" : "Copy"}
                  </button>
                </div>
              </div>

              <a
                href="https://account.xiaomi.com/pass/register"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#ff5a00] to-orange-500 px-4 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-orange-600/30 transition hover:opacity-95"
              >
                🚀 Open Xiaomi Register &amp; Verify Captcha
              </a>

              <div className="rounded-xl border border-indigo-500/30 bg-[#0b0d14] p-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-indigo-300">📩 Verification Inbox</span>
                  <button
                    type="button"
                    onClick={checkXmInbox}
                    disabled={inboxLoading}
                    className="rounded-lg bg-indigo-500/25 px-2.5 py-1 text-[11px] font-bold text-indigo-200 hover:bg-indigo-500/40"
                  >
                    {inboxLoading ? "Checking..." : "🔄 Check Mail"}
                  </button>
                </div>
                {inboxErr && <p className="mt-2 text-[11px] text-rose-400">{inboxErr}</p>}
                {!inboxErr && inboxMsgs.length === 0 && (
                  <p className="mt-2 text-[11px] text-slate-400">Xiaomi থেকে মেইল পাঠালে এখানে Check Mail চাপুন—কোড বা লিংক এখানেই চলে আসবে।</p>
                )}
                {inboxMsgs.length > 0 && (
                  <div className="mt-2 max-h-36 space-y-2 overflow-y-auto">
                    {inboxMsgs.map((m, i) => (
                      <div key={i} className="rounded-lg border border-white/10 bg-white/5 p-2 text-[11px]">
                        <div className="font-bold text-white">{m.subject || "Xiaomi Verification"}</div>
                        {m.otp && <div className="mt-0.5 font-mono font-extrabold text-emerald-400">OTP: {m.otp}</div>}
                        {m.text && <div className="mt-0.5 line-clamp-3 text-slate-300">{m.text}</div>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal 2: Xiaomi Official Account Delete */}
      {modal === "delete" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md overflow-hidden rounded-2xl border border-rose-500/35 bg-[#12141e] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-rose-600/25 to-red-600/15 px-4 py-3">
              <div>
                <h3 className="text-sm font-extrabold text-white">🗑️ Xiaomi Official Account Delete</h3>
                <p className="text-[11px] text-rose-200/80">স্থায়ীভাবে Mi / Xiaomi অ্যাকাউন্ট মুছে ফেলুন</p>
              </div>
              <button type="button" onClick={() => setModal(null)} className="rounded-lg bg-white/10 px-2.5 py-1 text-xs text-slate-300">✕</button>
            </div>

            <div className="space-y-3 p-4 text-xs text-slate-300">
              <div className="rounded-xl border border-rose-500/25 bg-rose-500/10 p-3 space-y-1.5 text-[11px] text-rose-200">
                <div className="font-bold text-rose-300">⚠️ ডিলিট করার আগে জরুরি চেকলিস্ট:</div>
                <div>• ফোন থেকে অবশ্যই <strong>Find Device / Mi Account Sign out</strong> করে নিন।</div>
                <div>• ডিলিট করলে Mi Cloud ডেটা ও অ্যাকাউন্ট আর ফিরিয়ে আনা যাবে না।</div>
              </div>

              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/10 bg-[#0b0d14] p-3 text-xs">
                <input
                  type="checkbox"
                  checked={delConfirm}
                  onChange={(e) => setDelConfirm(e.target.checked)}
                  className="h-4 w-4 accent-rose-500"
                />
                <span>হ্যাঁ, আমি আমার Xiaomi অ্যাকাউন্টটি স্থায়ীভাবে ডিলিট করতে চাই।</span>
              </label>

              <a
                href={delConfirm ? "https://account.xiaomi.com/pass/del" : undefined}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => { if (!delConfirm) e.preventDefault(); }}
                className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition ${
                  delConfirm
                    ? "bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-lg shadow-rose-600/30 hover:opacity-95"
                    : "cursor-not-allowed bg-white/10 text-slate-500"
                }`}
              >
                🗑️ Delete Xiaomi Account (Official)
              </a>
            </div>
          </div>
        </div>
      )}

      <div dangerouslySetInnerHTML={{ __html: stylesHtml }} />
      <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />
    </div>
  );
}
