"use client";

import { useEffect, useState } from "react";
import {
  Send,
  MessageCircle,
  MessagesSquare,
  FolderOpen,
  BadgeCheck,
  Users,
  MonitorPlay,
  Wrench,
  Music2,
  UserRound,
  Link2,
  type LucideIcon,
} from "lucide-react";
import { DEFAULT_FOOTER_COLUMNS, type FooterColumnItem } from "@/lib/footer";

const ICON_MAP: Record<string, LucideIcon> = {
  send: Send,
  whatsapp: MessageCircle,
  discord: MessagesSquare,
  folder: FolderOpen,
  badge: BadgeCheck,
  users: Users,
  youtube: MonitorPlay,
  wrench: Wrench,
  tiktok: Music2,
  user: UserRound,
  link: Link2,
};

export default function Footer() {
  const [columns, setColumns] = useState<FooterColumnItem[]>(DEFAULT_FOOTER_COLUMNS);

  useEffect(() => {
    fetch("/api/footer", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d?.columns)) setColumns(d.columns);
      })
      .catch(() => {});
  }, []);

  return (
    <footer className="mx-auto w-full max-w-7xl px-3 pb-24 pt-16 sm:px-5 lg:pb-8">
      <h2 className="text-center text-3xl font-extrabold tracking-tight">
        Join Our Community
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-relaxed text-ink-soft">
        Stay updated with the latest software keys, tutorials, and exclusive
        discounts across our social world.
      </p>

      {columns.map((col) => (
        <div key={col.heading} className="mt-10">
          <div className="flex items-center gap-4">
            <h3 className="text-sm font-extrabold tracking-[0.2em] text-magenta">
              {col.heading}
            </h3>
            <span className="h-px flex-1 bg-[#ddd3ee]" />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {col.links.map((link, idx) => {
              const Icon = ICON_MAP[link.icon] || Link2;
              const href = link.url?.trim() || "#";
              const isExternal = href.startsWith("http://") || href.startsWith("https://");
              return (
                <a
                  key={`${link.title}-${idx}`}
                  href={href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="card-shadow group flex items-center gap-3.5 rounded-2xl bg-white p-4"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-lav text-magenta">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-bold group-hover:text-magenta">
                      {link.title}
                    </span>
                    {link.sub && (
                      <span className="block truncate text-xs text-muted">
                        {link.sub}
                      </span>
                    )}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      ))}

      <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-line pt-5 text-xs text-muted sm:flex-row">
        <span>© 2026 SK MODZ OFC. All Rights Reserved.</span>
        <span className="flex gap-4">
          <a href="/privacy" className="hover:text-magenta">Privacy Policy</a>
          <a href="/terms" className="hover:text-magenta">Terms of Service</a>
        </span>
        <span>
          Developed by{" "}
          <span className="font-semibold text-magenta">Sk Modz Owner</span>
        </span>
      </div>
    </footer>
  );
}
