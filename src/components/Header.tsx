"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, Sun, Moon } from "lucide-react";
import type { SessionUser } from "@/lib/types";
import Drawer from "./Drawer";
import Logo from "./Logo";

export default function Header({ user }: { user: SessionUser | null }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dark, setDark] = useState(true);

  const openAuth = () => window.dispatchEvent(new CustomEvent("open-auth"));

  useEffect(() => {
    const saved = localStorage.getItem("sk_theme");
    const isDark = saved ? saved === "dark" : true;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("sk_theme", next ? "dark" : "light");
  };

  useEffect(() => {
    const open = () => setDrawerOpen(true);
    window.addEventListener("open-drawer", open);
    return () => window.removeEventListener("open-drawer", open);
  }, []);

  return (
    <>
      <header className="sticky top-3 z-40 mx-auto w-full max-w-7xl px-3 sm:px-5">
        <div className="flex items-center justify-between rounded-full border border-white/25 bg-white/15 py-2.5 pl-3 pr-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.18)] backdrop-blur-md">
          <Link href="/" aria-label="SK MODZ OFC home">
            <Logo />
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            {user ? (
              <Link
                href="/wallet"
                className="rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-sm font-bold backdrop-blur-sm"
              >
                <span className="text-magenta">৳</span>{" "}
                <span className="text-ink">
                  {user.walletBalance.toLocaleString("en-US")}
                </span>
              </Link>
            ) : (
              <>
                <Link
                  href="/resources"
                  className="hidden px-2 text-sm font-bold tracking-wide text-ink hover:text-magenta sm:block"
                >
                  TUTORIAL
                </Link>
                <Link
                  href="/reset-key"
                  className="hidden px-2 text-sm font-bold tracking-wide text-ink hover:text-magenta sm:block"
                >
                  RESET KEY
                </Link>
                <button
                  onClick={openAuth}
                  className="btn-gradient rounded-full px-5 py-2 text-sm font-bold"
                >
                  LOGIN
                </button>
              </>
            )}

            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title={dark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/25 bg-white/15 text-ink backdrop-blur-sm hover:text-magenta"
            >
              {dark ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5" />}
            </button>

            <button
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/25 bg-white/15 text-ink backdrop-blur-sm hover:text-magenta"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>
      <div className="h-[78px] shrink-0" aria-hidden="true" />
      <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        user={user}
      />
    </>
  );
}
