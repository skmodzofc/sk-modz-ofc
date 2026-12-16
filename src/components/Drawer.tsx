"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  X,
  Home,
  Wallet,
  KeyRound,
  GraduationCap,
  RefreshCcw,
  ChevronRight,
  LogIn,
  ShieldCheck,
  Wrench,
  Mail,
} from "lucide-react";
import Logo from "./Logo";
import AvatarPicker from "./AvatarPicker";
import type { SessionUser } from "@/lib/types";
import { taka } from "@/lib/format";

type AdminDrawerLink = { label: string; url: string };

const NAV = [
  { href: "/admin", label: "Admin Panel", icon: ShieldCheck, adminOnly: true },
  { href: "/", label: "Home", icon: Home },
  { href: "/wallet", label: "SK MODZ OFC Wallet", icon: Wallet },
  { href: "/profile", label: "My License Keys", icon: KeyRound },
  { href: "/resources", label: "Tutorial", icon: GraduationCap },
  { href: "/reset-key", label: "Key Reset", icon: RefreshCcw },
  { href: "/temp-mail", label: "Mail OTP Access", icon: Mail },
];

export default function Drawer({
  open,
  onClose,
  user,
}: {
  open: boolean;
  onClose: () => void;
  user: SessionUser | null;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [adminLinks, setAdminLinks] = useState<AdminDrawerLink[]>([
    { label: "Tools Site", url: "/tools" },
  ]);
  const [pickedHref, setPickedHref] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") {
      setPickedHref(pathname);
      return;
    }
    try {
      if (sessionStorage.getItem("sk_drawer_picked") === "/") {
        setPickedHref("/");
        return;
      }
    } catch {}
    setPickedHref((user?.role === "ADMIN" || user?.role === "SUBADMIN") ? "/admin" : "/");
  }, [pathname, user?.role, open]);

  useEffect(() => {
    if (!open || user?.role !== "ADMIN") return;
    fetch("/api/admin/drawer-links", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (Array.isArray(d?.links)) setAdminLinks(d.links);
      })
      .catch(() => {});
  }, [open, user?.role]);

  if (!open) return null;

  const selectNav = (href: string) => {
    try {
      sessionStorage.setItem("sk_drawer_picked", href);
    } catch {}
    setPickedHref(href);
    onClose();
  };

  const signOut = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    onClose();
    router.refresh();
  };

  const openAuth = () => {
    onClose();
    window.dispatchEvent(new CustomEvent("open-auth"));
  };

  const activeTarget =
    pickedHref ?? ((user?.role === "ADMIN" || user?.role === "SUBADMIN") && pathname === "/" ? "/admin" : pathname);

  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <aside className="drawer-slide absolute right-0 top-0 flex h-full w-[320px] max-w-[86vw] flex-col overflow-y-auto bg-white p-5">
        <div className="flex items-start justify-between">
          <div>
            <Logo small />
            <span className="mt-1.5 block text-[10px] font-semibold tracking-[0.22em] text-muted">
              COMMAND CENTER
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="grid h-9 w-9 place-items-center rounded-full bg-lav-soft text-ink-soft hover:text-magenta"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {user && (
          <div className="mt-5 rounded-3xl bg-lav-soft p-4">
            <div className="flex items-center gap-3">
              <AvatarPicker name={user.name} avatarUrl={user.avatarUrl} size="sm" />
              <span className="min-w-0">
                <span className="block truncate font-bold">{user.name}</span>
                <span className="block truncate text-xs text-muted">
                  {user.email}
                </span>
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between rounded-full bg-white px-4 py-2">
              <span className="text-[10px] font-semibold tracking-[0.2em] text-muted">
                WALLET BALANCE
              </span>
              <span className="text-sm font-extrabold text-magenta">
                {taka(user.walletBalance)}
              </span>
            </div>
          </div>
        )}

        <p className="mb-2 mt-6 text-[11px] font-semibold tracking-[0.25em] text-muted">
          NAVIGATION
        </p>
        <nav className="space-y-1.5">
          {NAV.filter(
            (item) => !("adminOnly" in item && item.adminOnly) || (user?.role === "ADMIN" || user?.role === "SUBADMIN")
          ).map((item) => {
            const active = activeTarget === item.href;
            const Icon = item.icon;
            return (
              <div key={item.href} className="space-y-1.5">
                <Link
                  href={item.href}
                  onClick={() => selectNav(item.href)}
                  className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-[#fbe7f8] text-magenta"
                      : "text-ink hover:bg-lav-soft"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                  <ChevronRight className="ml-auto h-4 w-4 opacity-60" />
                </Link>
                {item.href === "/admin" &&
                  (user?.role === "ADMIN" || user?.role === "SUBADMIN") &&
                  adminLinks.map((al, idx) => {
                    const href = al.url?.trim() || "#";
                    const isExternal = href.startsWith("http://") || href.startsWith("https://");
                    return (
                      <a
                        key={`${al.label}-${idx}`}
                        href={href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        onClick={onClose}
                        className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-ink hover:bg-lav-soft"
                      >
                        <Wrench className="h-5 w-5 text-magenta" />
                        {al.label}
                        <ChevronRight className="ml-auto h-4 w-4 opacity-60" />
                      </a>
                    );
                  })}
              </div>
            );
          })}

          {!user && (
            <button
              onClick={openAuth}
              className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold ${
                pathname === "/login"
                  ? "bg-[#fbe7f8] text-magenta"
                  : "text-ink hover:bg-lav-soft"
              }`}
            >
              <LogIn className="h-5 w-5" />
              LOGIN
              <ChevronRight className="ml-auto h-4 w-4 opacity-60" />
            </button>
          )}
        </nav>

        {user && (
          <div className="mt-auto pt-6">
            <button
              onClick={signOut}
              className="w-full rounded-full border-2 border-rose-200 py-2.5 font-bold text-rose-500 hover:bg-rose-50"
            >
              Sign Out
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
