"use client";

import { useEffect, useState } from "react";
import {
  ShieldCheck,
  LayoutDashboard,
  ShoppingBag,
  BarChart2,
  LayoutGrid,
  Ticket,
  Users,
  Globe,
  Image as ImageIcon,
  Settings as SettingsIcon,
  FolderOpen,
  Mail,
  UserCog,
  KeyRound,
  HardDrive,
} from "lucide-react";
import { api, cardCls, fmtDate, STATUS_STYLES } from "./shared";
import ProductsTab from "./ProductsTab";
import StockTab from "./StockTab";
import OrdersTab from "./OrdersTab";
import UsersTab from "./UsersTab";
import ContentTab from "./ContentTab";
import SettingsTab from "./SettingsTab";
import CouponsTab from "./CouponsTab";
import ZeroxPanelTab from "./ZeroxPanelTab";
import KeyGeneratorTab from "./KeyGeneratorTab";
import FooterTab from "./FooterTab";
import ApkStoreTab from "./ApkStoreTab";
import TempMailClient from "./TempMailClient";
import SubAdminsTab from "./SubAdminsTab";
import NeonUsageCard from "./NeonUsageCard";

const TABS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "products", label: "Marketplace", icon: ShoppingBag },
  { id: "apkstore", label: "APK Store", icon: HardDrive },
  { id: "tempmail", label: "Temp Mail", icon: Mail },
  { id: "stock", label: "Stock Dashboard", icon: BarChart2 },
  { id: "orders", label: "Sales & Logs", icon: LayoutGrid },
  { id: "coupons", label: "Coupons & Promo", icon: Ticket },
    { id: "keygen", label: "Key Generator", icon: Ticket },
  { id: "zerox", label: "Firebase Panel", icon: LayoutGrid },
  { id: "users", label: "User Management", icon: Users },
  { id: "subadmins", label: "Sub-Admins", icon: UserCog },
  { id: "footer", label: "Social Links", icon: Globe },
  { id: "content", label: "Hero Banners", icon: ImageIcon },
  { id: "panelapi", label: "Panel API", icon: KeyRound },
  { id: "settings", label: "API Settings", icon: SettingsIcon },
] as const;

type TabId = (typeof TABS)[number]["id"];

type Overview = {
  users: number;
  orders: number;
  revenue: number;
  keysDelivered: number;
  walletLiability: number;
  pendingOrders: number;
  recentOrders: {
    id: number;
    date: string;
    userEmail: string;
    productName: string;
    planLabel: string;
    amount: number;
    method: string;
    status: string;
  }[];
};

function OverviewTab() {
  const [data, setData] = useState<Overview | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    api<Overview>("/api/admin/overview")
      .then(setData)
      .catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="text-sm font-medium text-rose-600">{error}</p>;
  if (!data) return <p className="text-sm text-muted">Loading...</p>;

  const stats = [
    { label: "Total Users", value: String(data.users) },
    { label: "Total Orders", value: String(data.orders) },
    { label: "Revenue", value: `৳${data.revenue.toLocaleString("en-US")}` },
    { label: "Keys Delivered", value: String(data.keysDelivered) },
    {
      label: "Wallet Balances (owed)",
      value: `৳${data.walletLiability.toLocaleString("en-US")}`,
    },
    { label: "Pending Orders", value: String(data.pendingOrders) },
  ];

  return (
    <div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className={cardCls}>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-muted">
              {s.label.toUpperCase()}
            </p>
            <p className="mt-1 text-2xl font-extrabold">{s.value}</p>
          </div>
        ))}
      </div>

      <NeonUsageCard />
      <h3 className="mb-3 mt-8 font-extrabold">Recent Orders</h3>
      <div className={`${cardCls} overflow-x-auto p-0`}>
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-line text-left text-xs text-muted">
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Item</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {data.recentOrders.map((o) => (
              <tr key={o.id} className="border-b border-line/60 last:border-0">
                <td className="px-4 py-2.5">#{o.id}</td>
                <td className="px-4 py-2.5">{fmtDate(o.date)}</td>
                <td className="px-4 py-2.5">{o.userEmail}</td>
                <td className="px-4 py-2.5">
                  {o.productName} — {o.planLabel}
                </td>
                <td className="px-4 py-2.5 font-bold">৳{o.amount}</td>
                <td className="px-4 py-2.5">
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      STATUS_STYLES[o.status] ?? ""
                    }`}
                  >
                    {o.status}
                  </span>
                </td>
              </tr>
            ))}
            {data.recentOrders.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-muted">
                  No orders yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function AdminPanel({
  adminName,
  adminEmail,
  userRole = "ADMIN",
  adminPerms = [],
}: {
  adminName: string;
  adminEmail: string;
  userRole?: string;
  adminPerms?: string[];
}) {
  const isOwner = userRole === "ADMIN" && adminEmail.toLowerCase() === "mdshakibkhan293@gmail.com";
  const visibleTabs = isOwner
    ? TABS
    : TABS.filter((t) => t.id !== "subadmins" && adminPerms.includes(t.id));
  const [tab, setTab] = useState<TabId>((visibleTabs[0]?.id as TabId) ?? "overview");
  const [pspBal, setPspBal] = useState<number | null>(null);
  useEffect(() => {
    api<{ balance: number | null }>("/api/admin/psp-balance")
      .then((d) => {
        if (typeof d?.balance === "number") setPspBal(d.balance);
      })
      .catch(() => {});
  }, []);
  const [liveTime, setLiveTime] = useState("");

  useEffect(() => {
    const tick = () =>
      setLiveTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    tick();
    const timer = setInterval(tick, 15000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="mx-auto w-full max-w-5xl px-3 pb-16 pt-5 sm:px-5">
      <section className={`${cardCls} p-4 sm:p-5`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-magenta" />
            <h1 className="text-lg font-extrabold tracking-tight">
              Command Center
            </h1>
          </div>
          <p className="text-xs font-medium text-muted">
            {adminName} · {adminEmail}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {visibleTabs.map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border px-3 py-3 text-center transition ${
                  active
                    ? "btn-gradient border-transparent text-white shadow-md"
                    : "border-line bg-white text-ink-soft hover:border-magenta/40 hover:text-magenta"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span
                  className={`text-xs leading-tight ${
                    active ? "font-extrabold uppercase tracking-wide" : "font-semibold"
                  }`}
                >
                  {t.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <div className="mt-3 flex items-center justify-between rounded-2xl border border-emerald-200/80 bg-emerald-50/80 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />
          <span className="text-xs font-extrabold tracking-widest text-emerald-600">
            SYSTEM LIVE
          </span>
        </div>
        <span className="text-xs font-semibold text-emerald-600/80">
          {liveTime}
        </span>
      </div>

      <div className="mt-5">
        {tab === "overview" && (isOwner || adminPerms.includes("overview")) && <OverviewTab />}
        {tab === "products" && (isOwner || adminPerms.includes("products")) && <ProductsTab />}
        {tab === "apkstore" && (isOwner || adminPerms.includes("filesetup") || adminPerms.includes("products")) && <ApkStoreTab />}
        {tab === "tempmail" && (isOwner || adminPerms.includes("tempmail")) && <TempMailClient />}
        {tab === "stock" && (isOwner || adminPerms.includes("stock")) && <StockTab />}
        {tab === "orders" && (isOwner || adminPerms.includes("orders")) && <OrdersTab />}
        {tab === "coupons" && (isOwner || adminPerms.includes("coupons")) && <CouponsTab />}
        {tab === "keygen" && (isOwner || adminPerms.includes("coupons")) && <KeyGeneratorTab />}
        {tab === "zerox" && (isOwner) && <ZeroxPanelTab />}
        {tab === "users" && (isOwner || adminPerms.includes("users")) && <UsersTab />}
        {tab === "subadmins" && (isOwner) && <SubAdminsTab />}
        {tab === "footer" && (isOwner || adminPerms.includes("footer")) && <FooterTab />}
        {tab === "content" && (isOwner || adminPerms.includes("content")) && <ContentTab />}
        {tab === "panelapi" && (isOwner || adminPerms.includes("settings") || adminPerms.includes("panelapi")) && <SettingsTab mode="panelapi" />}
        {tab === "settings" && (isOwner || adminPerms.includes("settings")) && <SettingsTab mode="general" />}
      </div>
    </main>
  );
}
