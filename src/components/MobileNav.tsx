"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Home, Wallet, KeyRound, BookOpen, UserRound } from "lucide-react";
import type { SessionUser } from "@/lib/types";

const ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/wallet", label: "Wallet", icon: Wallet },
  { href: "/profile", label: "My Keys", icon: KeyRound },
  { href: "/resources", label: "Tutorial", icon: BookOpen },
];

export default function MobileNav({ user }: { user: SessionUser | null }) {
  const pathname = usePathname();
  const [pending, setPending] = useState<string | null>(null);

  useEffect(() => {
    setPending(null);
  }, [pathname]);

  const account = () => {
    if (user) window.dispatchEvent(new CustomEvent("open-drawer"));
    else window.dispatchEvent(new CustomEvent("open-auth"));
  };

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      <div className="grid grid-cols-5">
        {ITEMS.map((item) => {
          const active = (pending ?? pathname) === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              prefetch={true}
              onClick={() => setPending(item.href)}
              className={`flex flex-col items-center gap-0.5 py-2 text-[10px] font-semibold transition-transform active:scale-95 ${
                active ? "text-magenta" : "text-ink-soft"
              }`}
            >
              <span
                className={`grid h-7 w-12 place-items-center rounded-full ${
                  active ? "bg-[#fbe7f8]" : ""
                }`}
              >
                <Icon className="h-5 w-5" />
              </span>
              {item.label}
            </Link>
          );
        })}
        <button
          onClick={account}
          className="flex flex-col items-center gap-0.5 py-2 text-[10px] font-semibold text-ink-soft transition-transform active:scale-95"
        >
          <span className="grid h-7 w-12 place-items-center">
            {user ? (
              <span className="btn-gradient grid h-6 w-6 place-items-center overflow-hidden rounded-full text-[11px] font-extrabold ring-1 ring-magenta/40">
                {user.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={user.avatarUrl} alt={user.name} className="h-full w-full object-cover" />
                ) : (
                  user.name.charAt(0).toUpperCase()
                )}
              </span>
            ) : (
              <UserRound className="h-5 w-5" />
            )}
          </span>
          Account
        </button>
      </div>
    </nav>
  );
}
