"use client";

import { useEffect, useRef, useState } from "react";
import { Globe, KeyRound, Eye, EyeOff, Server, ExternalLink } from "lucide-react";
import { api, inputCls, labelCls, btnPrimary, cardCls } from "./shared";
import {
  YouTubeLogo,
  BinanceLogo,
  GatewayBadges,
  GoogleLogo,
} from "../BrandIcons";

type Settings = Record<string, string>;

function SecretInput({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        type={show ? "text" : "password"}
        className={`${inputCls} pr-10`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      <button
        type="button"
        onClick={() => setShow((v) => !v)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-magenta"
        aria-label={show ? "Hide" : "Show"}
      >
        {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
      </button>
    </div>
  );
}

export default function SettingsTab({ mode = "general" }: { mode?: "all" | "panelapi" | "general" }) {
  const [s, setS] = useState<Settings | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const setLoaded = useRef(false);
  const autoSaveSetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!s) return;
    if (!setLoaded.current) {
      setLoaded.current = true;
      return;
    }
    if (autoSaveSetTimer.current) clearTimeout(autoSaveSetTimer.current);
    setMsg("Saving...");
    autoSaveSetTimer.current = setTimeout(async () => {
      try {
        await api("/api/admin/settings", { method: "PUT", body: { settings: s } });
        setMsg("Auto-saved ✔");
      } catch (e) {
        setMsg(e instanceof Error ? e.message : "Save failed");
      }
    }, 120);
    return () => { if (autoSaveSetTimer.current) clearTimeout(autoSaveSetTimer.current); };
  }, [s]);
  const [pspMsg, setPspMsg] = useState("");
  const [pspBals, setPspBals] = useState<Record<number, number | null>>({});
  const [panelSaved, setPanelSaved] = useState<Record<number, boolean>>({});
  const savePanelUrl = async (srv: number, key: string, rawVal: string) => {
    const clean = rawVal.trim();
    await api("/api/admin/settings", { method: "PUT", body: { settings: { [key]: clean } } }).catch(() => {});
    setPanelSaved((prev) => ({ ...prev, [srv]: true }));
    setTimeout(() => setPanelSaved((prev) => ({ ...prev, [srv]: false })), 1800);
  };
  const refreshBal = async (srv?: 1 | 2 | 3 | 4 | 5) => {
    try {
      if (!srv) {
        const d = await api<{ balances: Record<number, number | null> }>("/api/admin/settings", { method: "POST", body: { all: true } });
        if (d.balances) setPspBals(d.balances);
      } else {
        const d = await api<{ balance: number | null }>("/api/admin/settings", { method: "POST", body: { server: srv } });
        setPspBals((prev) => ({ ...prev, [srv]: d.balance }));
      }
    } catch {}
  };
  useEffect(() => { void refreshBal(); }, []);
  const [livePsp, setLivePsp] = useState<number | null | "loading">("loading");
  const [origin, setOrigin] = useState("");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const uploadTo = async (file: File, key: string) => {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const d = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(d.error || "Upload failed");
    set(key, d.url);
  };

  useEffect(() => {
    api<{ settings: Settings }>("/api/admin/settings").then((d) => setS(d.settings));
    api<{ balance: number | null }>("/api/admin/settings", { method: "POST" }).then((d) => setLivePsp(d.balance)).catch(() => setLivePsp(null));
  }, []);

  if (!s) return <p className="text-sm text-muted">Loading...</p>;
  const set = (k: string, v: string) => setS((prev) => ({ ...(prev as Settings), [k]: v }));

  const save = async () => {
    setBusy(true);
    setMsg("");
    try {
      await api("/api/admin/settings", { method: "PUT", body: { settings: s } });
      setMsg("Settings saved ✔");
      const d = await api<{ settings: Settings }>("/api/admin/settings");
      setS(d.settings);
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Save failed");
    } finally {
      setBusy(false);
    }
  };

  const checkPsp = async () => {
    setPspMsg("Checking...");
    try {
      const d = await api<{ balance: number | null }>("/api/admin/settings", { method: "POST" });
      setLivePsp(d.balance);
      setPspMsg(
        d.balance === null
          ? "No response — check the PSP URLs/key, or PSP is not enabled."
          : `PSP balance: ৳${d.balance.toLocaleString("en-US")}`
      );
    } catch {
      setPspMsg("Check failed.");
    }
  };

  const toggle = (k: string, label: string) => (
    <label className="flex items-center gap-2 text-sm font-semibold">
      <input
        type="checkbox"
        checked={s[k] === "true"}
        onChange={(e) => set(k, e.target.checked ? "true" : "false")}
        className="h-4 w-4 accent-fuchsia-600"
      />
      {label}
    </label>
  );

  return (
    <div className="space-y-5">
      {mode !== "panelapi" && (
      <>
      <div className={cardCls}>
        <h3 className="flex items-center gap-2 font-extrabold">
          <Globe className="h-5 w-5 text-magenta" />
          Site
        </h3>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>BANNER IMAGE URL</label>
            <input className={inputCls} value={s.banner_image ?? ""} onChange={(e) => set("banner_image", e.target.value)} />
            <label className="mt-2 inline-block cursor-pointer rounded-full border border-line px-4 py-1.5 text-xs font-bold hover:border-magenta hover:text-magenta">
              Upload banner image
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (f) await uploadTo(f, "banner_image").catch((err) => setMsg(err.message));
                  e.target.value = "";
                }}
              />
            </label>
          </div>
          <div>
            <label className={`${labelCls} flex items-center gap-1.5`}>
              <YouTubeLogo className="h-4 w-4" />
              BANNER LINK (YOUTUBE)
            </label>
            <input className={inputCls} value={s.banner_link ?? ""} onChange={(e) => set("banner_link", e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>BANNER 2 IMAGE URL (SLIDER)</label>
            <input className={inputCls} value={s.banner_image_2 ?? ""} onChange={(e) => set("banner_image_2", e.target.value)} placeholder="2nd sliding banner image URL" />
            <label className="mt-2 inline-block cursor-pointer rounded-full border border-line px-4 py-1.5 text-xs font-bold hover:border-magenta hover:text-magenta">
              Upload banner 2 image
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (f) await uploadTo(f, "banner_image_2").catch((err) => setMsg(err.message));
                  e.target.value = "";
                }}
              />
            </label>
          </div>
          <div>
            <label className={`${labelCls} flex items-center gap-1.5`}>
              <YouTubeLogo className="h-4 w-4" />
              BANNER 2 LINK (YOUTUBE)
            </label>
            <input className={inputCls} value={s.banner_link_2 ?? ""} onChange={(e) => set("banner_link_2", e.target.value)} placeholder="https://youtube.com/..." />
          </div>
          <div>
            <label className={`${labelCls} flex items-center gap-1.5`}>
              <BinanceLogo className="h-4 w-4" />
              BINANCE ID (MANUAL DEPOSITS)
            </label>
            <input className={inputCls} value={s.binance_id ?? ""} onChange={(e) => set("binance_id", e.target.value)} placeholder="Shown in the Add Money window" />
          </div>
        </div>
      </div>

      <div className={cardCls}>
        <h3 className="flex flex-wrap items-center gap-2 font-extrabold">
          <GatewayBadges />
          SkyPayBD — bKash / Nagad Gateway
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          Get the API key from your SkyPayBD merchant account. Automatic payment verification works only while
          your plan is active and your Android device with the SkyPay app stays online.
        </p>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>API KEY</label>
            <input className={inputCls} value={s.skypay_api_key ?? ""} onChange={(e) => set("skypay_api_key", e.target.value)} placeholder="Paste the SkyPay API key" />
          </div>
          <div>
            <label className={labelCls}>BASE URL</label>
            <input className={inputCls} value={s.skypay_base_url ?? ""} onChange={(e) => set("skypay_base_url", e.target.value)} />
          </div>
          <div className="flex items-end pb-1">{toggle("skypay_enabled", "Gateway enabled")}</div>
        </div>
      </div>
      </>
      )}

      {(mode === "panelapi" || mode === "all") && (
      [1, 2, 3, 4, 5].map((srv) => {
        const p = srv === 1 ? "psp" : `psp${srv}`;
        const srvTitle = srv === 4 ? "Delta mod" : srv === 5 ? "Rox mods" : `PSP Licence Server ${srv}`;
        const srvSub = srv === 4 ? "Delta mod" : srv === 5 ? "Rox mods" : `PSP server ${srv}`;
        const bal = pspBals[srv];
        return (
          <div key={srv} className={cardCls}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="flex items-center gap-2 font-extrabold">
                  <KeyRound className="h-5 w-5 text-magenta" />
                  {srvTitle}
                </h3>
                {(() => {
                  const rawUrl = (s[`${p}_panel_url`] || "").trim();
                  const href = rawUrl ? (/^https?:\/\//i.test(rawUrl) ? rawUrl : "https://" + rawUrl) : "";
                  return (
                    <div className="flex items-center gap-1.5">
                      {href ? (
                        <a
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          title={`Open ${srvTitle} login in Chrome`}
                          className="inline-flex h-7 items-center gap-1 rounded-full bg-gradient-to-r from-fuchsia-600 to-indigo-600 px-2.5 text-[10px] font-extrabold text-white shadow-sm transition hover:scale-105 hover:brightness-110 active:scale-95"
                        >
                          <Server className="h-3 w-3" />
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      ) : (
                        <span
                          title="Paste panel login URL beside to enable 1-tap Chrome open"
                          className="inline-flex h-7 items-center gap-1 rounded-full border border-line bg-lav-soft px-2.5 text-[10px] font-bold text-muted"
                        >
                          <Server className="h-3 w-3" />
                        </span>
                      )}
                      <input
                        type="url"
                        placeholder="Panel login URL..."
                        value={s[`${p}_panel_url`] ?? ""}
                        onChange={(e) => set(`${p}_panel_url`, e.target.value)}
                        onPaste={(e) => {
                          const txt = e.clipboardData?.getData("text") ?? "";
                          setTimeout(() => void savePanelUrl(srv, `${p}_panel_url`, txt || (e.target as HTMLInputElement).value), 20);
                        }}
                        onBlur={(e) => void savePanelUrl(srv, `${p}_panel_url`, e.target.value)}
                        className="w-36 rounded-full border border-line bg-lav-soft/70 px-2.5 py-1 text-[11px] font-semibold text-ink outline-none transition focus:w-48 focus:border-magenta sm:w-44"
                      />
                      {panelSaved[srv] && (
                        <span className="text-[10px] font-extrabold text-emerald-600">Saved ✔</span>
                      )}
                    </div>
                  );
                })()}
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={s[`${p}_enabled`] === "true"}
                  onChange={async (e) => {
                    const val = e.target.checked ? "true" : "false";
                    set(`${p}_enabled`, val);
                    await api("/api/admin/settings", { method: "PUT", body: { settings: { [`${p}_enabled`]: val } } }).catch(() => {});
                    if (val === "true") void refreshBal(srv as 1 | 2 | 3 | 4 | 5);
                  }}
                  className="h-4 w-4 accent-fuchsia-600"
                  title={`Enable ${srv === 4 ? 'Delta mod' : srv === 5 ? 'Rox mods' : `PSP Server ${srv}`}`}
                />
                {s[`${p}_enabled`] === "true" ? (
                  <button
                    type="button"
                    onClick={() => void refreshBal(srv as 1 | 2 | 3 | 4 | 5)}
                    className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-700 hover:brightness-95"
                    title="Tap to refresh balance"
                  >
                    {bal === undefined ? "Loading..." : bal !== null ? `PSP balance: ৳${bal}` : "Check URL / Key"}
                  </button>
                ) : (
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-muted">
                    Server Off
                  </span>
                )}
              </div>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-muted">
              The two API links + key from your PSP panel #{srv}. Plans set to “{srvSub}” generate keys live from here.
            </p>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <div>
                <label className={labelCls}>GENERATE-KEY API URL</label>
                <input className={inputCls} value={s[`${p}_generate_url`] ?? ""} onChange={(e) => set(`${p}_generate_url`, e.target.value)} />
              </div>
              <div>
                <label className={labelCls}>BALANCE-CHECK API URL</label>
                <input className={inputCls} value={s[`${p}_balance_url`] ?? ""} onChange={(e) => set(`${p}_balance_url`, e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>API KEY / TOKEN</label>
                <SecretInput value={s[`${p}_api_key`] ?? ""} onChange={(v) => set(`${p}_api_key`, v)} placeholder={`Paste ${srv === 4 ? 'Delta mod' : srv === 5 ? 'Rox mods' : `PSP Server ${srv}`} API key`} />
              </div>
            </div>
          </div>
        );
      })
      )}

      {mode !== "panelapi" && (
      <>
      <div className={cardCls}>
        <h3 className="flex items-center gap-2 font-extrabold">
          <GoogleLogo className="h-5 w-5" />
          Google Sign-In
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          Lets visitors register and log in with their Google account. Create an OAuth client in your
          Google Cloud Console and paste its ID and secret here. In that same Google client, add this
          exact Authorized Redirect URI:
        </p>
        <p className="mt-2 select-all rounded-xl bg-slate-100 px-3 py-2 font-mono text-xs">
          {origin ? `${origin}/api/auth/google/callback` : "/api/auth/google/callback"}
        </p>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>CLIENT ID</label>
            <input className={inputCls} value={s.google_client_id ?? ""} onChange={(e) => set("google_client_id", e.target.value)} placeholder="....apps.googleusercontent.com" />
          </div>
          <div>
            <label className={labelCls}>CLIENT SECRET</label>
            <input className={inputCls} value={s.google_client_secret ?? ""} onChange={(e) => set("google_client_secret", e.target.value)} placeholder="Paste the Google client secret" />
          </div>
          <div className="flex items-end pb-1">{toggle("google_enabled", "Google sign-in enabled")}</div>
        </div>
      </div>

      <div className={cardCls}>
        <h3 className="font-extrabold">Checkout Rules &amp; Conditions (Notice Box)</h3>
        <p className="mt-1 text-xs text-muted">
          Shown below "Change Pricing Plan" in the product checkout window.
        </p>
        <div className="mt-3 space-y-3">
          <div>{toggle("checkout_notice_enabled", "Show Rules & Conditions box")}</div>
          <div>
            <label className={labelCls}>BOX TITLE</label>
            <input
              className={inputCls}
              value={s.checkout_notice_title ?? "Rules & Conditions"}
              onChange={(e) => set("checkout_notice_title", e.target.value)}
            />
          </div>
          <div>
            <label className={labelCls}>NOTICE TEXT (SUPPORTS BANGLA &amp; EMOJI)</label>
            <textarea
              rows={4}
              className={inputCls}
              value={s.checkout_notice_body ?? "✅ NOTE: All keys are verified and delivered instantly.\n⚠️ এটি কেনার সময় নিজ দায়িত্বে নিবেন। কারণ লগইন Key রিফান্ড করা যায় না, ধন্যবাদ।"}
              onChange={(e) => set("checkout_notice_body", e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className={cardCls}>
        <h3 className="font-extrabold">AI Customer Support (Gemini + Voice)</h3>
        <p className="mt-1 text-xs text-muted">
          24/7 Bangla, English &amp; Voice support assistant that checks each logged-in customer&apos;s own orders and keys safely.
        </p>
        <div className="mt-3 space-y-3">
          <div>{toggle("ai_support_enabled", "Enable AI Support Chat Widget")}</div>
          <div>
            <label className={labelCls}>GEMINI API KEY (GOOGLE AI STUDIO)</label>
            <input
              className={inputCls}
              value={s.gemini_api_key ?? ""}
              onChange={(e) => set("gemini_api_key", e.target.value)}
              placeholder="AIzaSy..."
            />
          </div>
          <div>
            <label className={labelCls}>EXTRA SUPPORT INSTRUCTIONS (OPTIONAL)</label>
            <textarea
              rows={3}
              className={inputCls}
              value={s.ai_support_prompt ?? ""}
              onChange={(e) => set("ai_support_prompt", e.target.value)}
              placeholder="e.g. Support Telegram: @yourhandle, Refund policy..."
            />
          </div>
        </div>
      </div>

      <div className={cardCls}>
        <h3 className="flex items-center gap-2 font-extrabold">
          <a
            href="https://myaccount.google.com/apppasswords"
            target="_blank"
            rel="noreferrer"
            title="Create 16-Digit Google App Password"
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-line bg-lav-soft shadow-xs transition hover:scale-105 hover:border-magenta"
          >
            <GoogleLogo className="h-5 w-5" />
          </a>
          <span>Temp Mail (Gmail IMAP &amp; Telegram)</span>
        </h3>
        <p className="mt-1 text-xs text-muted">
          Set your Gmail &amp; 16-character Google App Password for @skmodz.pro inbox sync.
        </p>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>GMAIL USER</label>
            <input className={inputCls} value={s.temp_mail_gmail_user ?? ""} onChange={(e) => set("temp_mail_gmail_user", e.target.value)} placeholder="mdshakibkhan293@gmail.com" />
          </div>
          <div>
            <label className={labelCls}>GOOGLE 16-DIGIT APP PASSWORD (TEMP MAIL API)</label>
            <input className={inputCls} value={s.temp_mail_gmail_pass ?? ""} onChange={(e) => set("temp_mail_gmail_pass", e.target.value)} placeholder="xxxx xxxx xxxx xxxx" />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>TELEGRAM BOT TOKEN (OPTIONAL)</label>
            <input className={inputCls} value={s.temp_mail_tg_token ?? ""} onChange={(e) => set("temp_mail_tg_token", e.target.value)} placeholder="123456:ABC..." />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        
        {msg && <span className="text-sm font-semibold text-emerald-600">{msg}</span>}
      </div>
      </>
      )}
</div>
  );
}
