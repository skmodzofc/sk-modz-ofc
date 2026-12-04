"use client";

import { isPlanCouponEligible } from "@/lib/couponEligibility";

import React, { useEffect, useState } from "react";

class BuyModalErrorBoundary extends React.Component<{ children: React.ReactNode }, { err: string | null }> {
  constructor(props: { children: React.ReactNode }) { super(props); this.state = { err: null }; }
  static getDerivedStateFromError(e: Error) { return { err: e?.message || String(e) }; }
  render() {
    if (this.state.err) return <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"><div className="w-full max-w-md rounded-2xl bg-white p-5 text-center"><p className="text-sm font-bold text-rose-600">Error: {this.state.err}</p></div></div>;
    return this.props.children;
  }
}
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  X,
  ChevronRight,
  Zap,
  ShieldCheck,
  Wallet,
  Landmark,
  CheckCircle2,
  Copy,
  Check,
  Tag,
} from "lucide-react";
import type { PlanDTO, ProductDTO, SessionUser } from "@/lib/types";
import { SetupDownloadsButton } from "./SetupDownloadsModal";
import { taka } from "@/lib/format";

export default function BuyModal({
  product,
  user,
  onClose,
}: {
  product: ProductDTO;
  user: SessionUser | null;
  onClose: () => void;
}) {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2>(1);
  const [plan, setPlan] = useState<PlanDTO | null>(null);
  const [method, setMethod] = useState<"wallet" | "gateway">("gateway");
  const [needLogin, setNeedLogin] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [successKey, setSuccessKey] = useState<string | null>(null);
  const [deliveryOrderId, setDeliveryOrderId] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discount: number;
    finalPrice: number;
  } | null>(null);
  const [couponErr, setCouponErr] = useState("");
  const [couponBusy, setCouponBusy] = useState(false);
  const [checkoutNotice, setCheckoutNotice] = useState<{ enabled: boolean; title: string; body: string } | null>(null);
  const [servers, setServers] = useState<Array<{ id: number; delivery: string; label: string; online: boolean }>>([
    { id: 1, delivery: "PSP", label: "Server 1", online: true },
    { id: 2, delivery: "PSP2", label: "Server 2", online: false },
    { id: 3, delivery: "PSP3", label: "Server 3", online: false },
  ]);
  const [selectedSrv, setSelectedSrv] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/servers/status", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d?.servers)) setServers(d.servers);
      })
      .catch(() => {});
    fetch("/api/notice", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setCheckoutNotice(d))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const hasPspPlans = product.plans.some((pl) => ["PSP", "PSP2", "PSP3", "PSP4", "PSP5"].includes(pl.delivery));
  const preferredDeliv = product.plans.find((pl) => ["PSP", "PSP2", "PSP3", "PSP4", "PSP5"].includes(pl.delivery))?.delivery;
  const preferredSrvId = preferredDeliv === "PSP5" ? 5 : preferredDeliv === "PSP4" ? 4 : preferredDeliv === "PSP3" ? 3 : preferredDeliv === "PSP2" ? 2 : preferredDeliv === "PSP" ? 1 : null;
  const srvHasPlans = (sid: number) =>
    product.plans.some((pl) =>
      sid === 1 ? (pl.hasSrv1 || pl.delivery === "PSP") : sid === 2 ? (pl.hasSrv2 || pl.delivery === "PSP2") : sid === 3 ? (pl.hasSrv3 || pl.delivery === "PSP3") : sid === 4 ? ((pl as any).hasSrv4 || pl.delivery === "PSP4") : ((pl as any).hasSrv5 || pl.delivery === "PSP5")
    );
  const autoSrv =
    (preferredSrvId && servers.find((s) => s.id === preferredSrvId && s.online && srvHasPlans(s.id))?.id) ??
    servers.find((s) => s.online && srvHasPlans(s.id))?.id ??
    servers.find((s) => s.online)?.id ??
    1;
  const activeSrvNum = selectedSrv === "PSP5" ? 5 : selectedSrv === "PSP4" ? 4 : selectedSrv === "PSP2" ? 2 : selectedSrv === "PSP3" ? 3 : selectedSrv === "PSP" ? 1 : autoSrv;
  const activeSrv = activeSrvNum === 5 ? "PSP5" : activeSrvNum === 4 ? "PSP4" : activeSrvNum === 2 ? "PSP2" : activeSrvNum === 3 ? "PSP3" : "PSP";
  const hasAnyForSrv = product.plans.some((pl) =>
    srvHasPlans(activeSrvNum)
  );
  const visiblePlans = hasPspPlans && hasAnyForSrv
    ? product.plans.filter((pl) => {
        if (

!["PSP", "PSP2", "PSP3", "PSP4", "PSP5"].includes(pl.delivery)) return true;
        if (activeSrvNum === 1) return pl.hasSrv1 || pl.delivery === "PSP";
        if (activeSrvNum === 2) return pl.hasSrv2 || pl.delivery === "PSP2";
        if (activeSrvNum === 3) return pl.hasSrv3 || pl.delivery === "PSP3";
        if (activeSrvNum === 4) return (pl as any).hasSrv4 || pl.delivery === "PSP4";
        return (pl as any).hasSrv5 || pl.delivery === "PSP5";
      })
    : product.plans;
  const isProdOffline = product.badge === "OFFLINE";
  const balance = user?.walletBalance ?? 0;
  const couponEligible = plan ? isPlanCouponEligible(plan.label) : false;
  const finalAmount = couponEligible && appliedCoupon ? appliedCoupon.finalPrice : (plan?.price ?? 0);
  const walletEnough = plan !== null && balance >= finalAmount;

  const pickPlan = (p: PlanDTO) => {
    if (isProdOffline) { setError("This product is currently offline."); return; }
    if (!p.available) return;
    setPlan(p);
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponErr("");
    setMethod(balance >= p.price ? "wallet" : "gateway");
    setStep(2);
  };

  const applyCoupon = async () => {
    if (!couponEligible) return;
    if (!plan || !couponInput.trim()) return;
    setCouponBusy(true);
    setCouponErr("");
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: couponInput.trim(), planId: plan.id }),
      });
      const data = await res.json();
      if (!res.ok) {
        setCouponErr(data.error || "Invalid coupon.");
        setAppliedCoupon(null);
        return;
      }
      setAppliedCoupon({
        code: data.code,
        discount: data.discount,
        finalPrice: data.finalPrice,
      });
      if (balance >= data.finalPrice) setMethod("wallet");
    } catch {
      setCouponErr("Could not verify coupon.");
    } finally {
      setCouponBusy(false);
    }
  };

  const pay = async () => {
    if (!user) {
      setNeedLogin(true);
      return;
    }
    if (!plan) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planId: plan.id,
          method,
          couponCode: (couponEligible && appliedCoupon ? appliedCoupon.code : undefined) ?? "",
          server: activeSrvNum,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Payment failed. Please try again.");
        return;
      }
      if (data.paymentUrl) {
        window.location.href = data.paymentUrl;
        return;
      }
      if (data.licenseKey) {
        if (data.orderId) setDeliveryOrderId(Number(data.orderId));
        setSuccessKey(data.licenseKey);
        router.refresh();
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const copyKey = async () => {
    if (!successKey) return;
    try {
      await navigator.clipboard.writeText(successKey);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <BuyModalErrorBoundary>
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal-pop relative my-auto max-h-[90vh] w-full max-w-md overflow-y-auto rounded-[24px] bg-white p-5">
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-lav-soft text-ink-soft hover:text-magenta"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3 pr-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt={product.name}
            className="h-12 w-12 rounded-xl object-cover"
          />
          <div>
            <h3 className="font-extrabold leading-tight">{product.name}</h3>
            {isProdOffline && (
              <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-[10px] font-extrabold text-rose-600">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-500" /> OFFLINE
              </span>
            )}
          </div>
        </div>

        {successKey && plan && (
          <div className="mt-2 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-online" />
            <h4 className="mt-2 text-lg font-extrabold">Payment Successful!</h4>
            <p className="text-sm text-muted">
              {product.name} — {plan.label}
            </p>
            <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 text-[11px] font-extrabold text-emerald-700">
                Server {activeSrvNum}
              </span>
              {deliveryOrderId && (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-3 py-0.5 text-[11px] font-extrabold text-amber-800">
                  Delivery ID: #{100000 + deliveryOrderId}
                </span>
              )}
            </div>
            <div className="mt-4 rounded-2xl border border-line bg-lav-soft/80 p-3.5 text-left">
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-muted">
                  Your License Key
                </span>
                <button
                  type="button"
                  onClick={copyKey}
                  className="inline-flex items-center gap-1 rounded-lg border border-line bg-white px-2.5 py-1 text-[10px] font-extrabold text-magenta shadow-xs hover:border-magenta"
                >
                  {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              <p className="select-all break-all font-mono text-sm font-extrabold tracking-wide text-ink">
                {successKey}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <Link href="/profile" className="btn-gradient rounded-full px-5 py-2.5 text-xs font-extrabold">
                View My Keys
              </Link>
              <SetupDownloadsButton
                productName={product.name}
                setupVideoUrl={product.setupVideoUrl}
                apkFileUrl={product.apkFileUrl}
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#b93eda] via-[#8b5cf6] to-[#6366f1] px-5 py-2.5 text-xs font-extrabold text-white shadow-[0_8px_20px_-6px_rgba(139,92,246,0.55)] transition hover:brightness-110 active:scale-[0.98]"
              />
              <button
                onClick={onClose}
                className="rounded-full border border-line px-4 py-2.5 text-xs font-bold hover:border-magenta"
              >
                Done
              </button>
            </div>
          </div>
        )}

        {!successKey && step === 1 && (
          <>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Select your preferred pricing plan below. All keys are verified and delivered instantly.
            </p>
            <h4 className="mt-4 text-base font-extrabold">Choose a Plan</h4>
            <div className="no-scrollbar mt-4 max-h-[52vh] space-y-2.5 overflow-y-auto pr-1">
              {step === 1 && error && (
              <div className="mb-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-center text-xs font-extrabold text-rose-600">
                {error}
              </div>
            )}
            {hasPspPlans && (
              <div className="mb-3">
                <p className="mb-1.5 text-[11px] font-bold tracking-wider text-muted">SELECT SERVER</p>
                <div className="grid grid-cols-3 gap-2">
                  {servers.filter((s) => s.id <= 3 || srvHasPlans(s.id)).map((srv) => {
                    const hasPlansForSrv = srvHasPlans(srv.id);
                    const isOnline = srv.online;
                    const canUse = isOnline && hasPlansForSrv;
                    const active = activeSrv === srv.delivery;
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        disabled={!canUse}
                        onClick={() => setSelectedSrv(srv.delivery)}
                        className={`flex flex-col items-center rounded-xl border px-2 py-2 text-center transition ${
                          active
                            ? "border-magenta bg-[#fbe7f8] text-magenta shadow-sm"
                            : canUse
                            ? "border-line bg-lav-soft text-ink hover:border-magenta/50"
                              : "cursor-not-allowed pointer-events-none border-line/40 bg-slate-100/60 opacity-35 blur-[1px]"
                        }`}
                      >
                        <span className="text-xs font-extrabold">{srv.label}</span>
                        <span className={`mt-1 inline-flex items-center gap-1 text-[10px] font-bold ${!hasPlansForSrv ? "text-muted" : isOnline ? "text-emerald-600" : "text-rose-500"}`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${!hasPlansForSrv ? "bg-slate-400" : isOnline ? "bg-emerald-500" : "bg-rose-500"}`} />
                          {!hasPlansForSrv ? "N/A" : isOnline ? "ONLINE" : "OFFLINE"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            {visiblePlans.map((p) => (
                <button
                  key={p.id}
                  disabled={!p.available}
                  onClick={() => pickPlan(p)}
                  className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left ${
                    p.available
                      ? "border-line bg-white hover:border-magenta"
                      : "cursor-not-allowed border-line bg-lav-soft opacity-60"
                  }`}
                >
                  <span>
                    <span className="block text-sm font-bold">{p.label}</span>
                    {p.available ? (
                      <span className="mt-0.5 flex items-center gap-1 text-[11px] font-semibold text-magenta">
                        <Zap className="h-3 w-3" fill="currentColor" />
                        INSTANT DELIVERY
                      </span>
                    ) : (
                      <span className="mt-0.5 block text-[11px] font-semibold text-offline">
                        CURRENTLY UNAVAILABLE
                      </span>
                    )}
                  </span>
                  {p.available ? (<span className="flex items-center gap-1"><span className="font-extrabold text-magenta">{taka(p.price)}</span><ChevronRight className="h-4 w-4 text-muted" /></span>) : (<span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-extrabold text-rose-600">STOCK OUT</span>)}
                </button>
              ))}
            </div>
          </>
        )}

        {!successKey && step === 2 && plan && (
          <>
            <div className="mt-4 rounded-2xl border border-line bg-lav-soft/60 p-3.5">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-muted">
                SELECTED PACKAGE
              </p>
              <p className="text-base font-extrabold">{plan.label}</p>
              <div className="mt-2 flex items-center justify-between border-t border-line/60 pt-2">
                <span className="text-[11px] font-semibold tracking-[0.16em] text-muted">
                  AMOUNT TO PAY:
                </span>
                <span className="text-xl font-extrabold text-magenta">
                  {appliedCoupon && (
                    <span className="mr-2 text-sm font-semibold text-muted line-through">
                      {taka(plan.price)}
                    </span>
                  )}
                  {taka(finalAmount)}
                </span>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 shrink-0 text-online" />
              <span className="text-xs text-muted">
                End-to-end encrypted · Secure Checkout
              </span>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <button
                disabled={!walletEnough}
                onClick={() => setMethod("wallet")}
                className={`flex flex-col items-center rounded-2xl border p-3 text-center ${
                  !walletEnough
                    ? "cursor-not-allowed border-line opacity-60"
                    : method === "wallet"
                      ? "border-2 border-magenta bg-lav-soft"
                      : "border-line hover:border-magenta"
                }`}
              >
                <Wallet className="h-5 w-5 text-magenta" />
                <span className="mt-1.5 text-xs font-bold">SK MODZ Wallet</span>
                <span className="text-[11px] text-muted">
                  Bal: {taka(balance)} {!walletEnough ? "(Low)" : ""}
                </span>
              </button>

              <button
                onClick={() => setMethod("gateway")}
                className={`flex flex-col items-center rounded-2xl border p-3 text-center ${
                  method === "gateway"
                    ? "border-2 border-orange-400 bg-orange-50"
                    : "border-line hover:border-orange-300"
                }`}
              >
                <Landmark className="h-5 w-5 text-gold-b" />
                <span className="mt-1.5 text-xs font-bold">Gateway</span>
                <span className="text-[11px] text-muted">bKash · Nagad</span>
              </button>
            </div>

            {error && (
              <p className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-600">
                {error}
              </p>
            )}

            {couponEligible && (
<div className="mt-3">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <input
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="Coupon Code (optional)"
                    disabled={!!appliedCoupon}
                    className="w-full rounded-full border border-line bg-lav-soft/50 py-2 pl-9 pr-3 text-xs font-bold uppercase outline-none focus:border-magenta"
                  />
                </div>
                {appliedCoupon ? (
                  <button
                    type="button"
                    onClick={() => {
                      setAppliedCoupon(null);
                      setCouponInput("");
                    }}
                    className="rounded-full border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-600"
                  >
                    Remove
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={applyCoupon}
                    disabled={couponBusy || !couponInput.trim()}
                    className="btn-gradient rounded-full px-4 py-2 text-xs font-bold disabled:opacity-50"
                  >
                    {couponBusy ? "..." : "Apply"}
                  </button>
                )}
              </div>
              {couponErr && (
                <p className="mt-1.5 px-2 text-xs font-semibold text-rose-600">{couponErr}</p>
              )}
              {appliedCoupon && (
                <p className="mt-1.5 px-2 text-xs font-semibold text-online">
                  Coupon {appliedCoupon.code} applied (-{taka(appliedCoupon.discount)})
                </p>
              )}
            </div>
)}

            {needLogin ? (
              <div className="mt-3 rounded-2xl bg-lav-soft p-3 text-center">
                <p className="text-sm font-semibold">Please login to continue.</p>
                <button
                  onClick={() => {
                    onClose();
                    window.dispatchEvent(new CustomEvent("open-auth"));
                  }}
                  className="btn-gradient mt-2 rounded-full px-6 py-2 text-sm font-bold"
                >
                  LOGIN
                </button>
              </div>
            ) : (
              <button
                onClick={pay}
                disabled={busy}
                className="btn-gold mt-3 w-full rounded-full py-3 font-extrabold disabled:opacity-60"
              >
                {busy ? "PROCESSING..." : `PAY ${taka(finalAmount)}`}
              </button>
            )}

            <button
              onClick={() => {
                setStep(1);
                setNeedLogin(false);
              }}
              className="mt-2.5 w-full text-center text-xs font-semibold text-magenta"
            >
              Change Pricing Plan
            </button>

            {checkoutNotice?.enabled && (checkoutNotice.body || "").trim() && (
              <div className="mt-3 rounded-2xl border border-line bg-lav-soft/70 p-3.5 text-left">
                <p className="text-xs font-extrabold text-ink">
                  {checkoutNotice.title || "Rules & Conditions"}
                </p>
                <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-ink-soft">
                  {checkoutNotice.body}
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
    </BuyModalErrorBoundary>
  );
}