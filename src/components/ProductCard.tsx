"use client";

import { ShoppingCart, FolderOpen } from "lucide-react";
import type { ProductDTO } from "@/lib/types";
import { cardPrice } from "@/lib/format";

function Badge({ badge }: { badge: string | null }) {
  if (!badge) return null;
  if (badge === "UPDATE_COMING_SOON") {
    return (
      <span className="absolute right-2 top-2 flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 px-2.5 py-1 text-[9px] font-black tracking-wide text-white shadow-lg ring-1 ring-white/40">
        <span className="h-1.5 w-1.5 animate-ping rounded-full bg-white" />
        UPDATE COMING SOON
      </span>
    );
  }
  if (badge === "IOS") {
    return (
      <span className="absolute right-2 top-2 rounded-full bg-grape px-2.5 py-0.5 text-[10px] font-bold text-white">
        IOS
      </span>
    );
  }
  const styles: Record<string, { dot: string; text: string; label: string }> = {
    ONLINE: { dot: "bg-green-400", text: "text-green-400", label: "ONLINE" },
    OFFLINE: { dot: "bg-red-400", text: "text-red-400", label: "OFFLINE" },
    ONLINE_BLUE: { dot: "bg-sky-400", text: "text-sky-400", label: "ONLINE" },
    STOCK_AVAILABLE: { dot: "bg-emerald-400", text: "text-emerald-400", label: "STOCK AVAILABLE" },
  };
  const s = styles[badge];
  if (!s) return null;
  return (
    <span
      className={`absolute right-2 top-2 flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-0.5 text-[10px] font-bold backdrop-blur-sm ${s.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}

export default function ProductCard({
  product,
  onBuy,
  onSetup,
}: {
  product: ProductDTO;
  onBuy: (p: ProductDTO) => void;
  onSetup: (p: ProductDTO) => void;
}) {
  const isOffline = product.badge === "OFFLINE";
  const price = product.plans.length
    ? Math.min(...product.plans.map((p) => p.price))
    : 0;

  return (
    <article className="card-shadow flex flex-col rounded-[22px] bg-white p-3">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-lav">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <Badge badge={product.badge} />
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5">
        <span className="rounded-full bg-[#fbe7f8] px-3 py-0.5 text-[13px] font-black tracking-wide text-magenta">
          PRICE {cardPrice(price)}
        </span>
        {typeof product.stockCount === "number" && (
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
              product.stockCount > 0
                ? "bg-emerald-100 text-emerald-700"
                : "bg-rose-100 text-rose-600"
            }`}
          >
            {product.stockCount > 0 ? `STOCK: ${product.stockCount}` : "STOCK: 0"}
          </span>
        )}
      </div>

      <div className="mt-1.5 rounded-lg bg-[#80808026] px-2.5 py-1.5 text-center text-[13px] font-extrabold uppercase leading-snug">
        {product.name}
      </div>

      <button
          disabled={isOffline}
          onClick={() => !isOffline && onBuy(product)}
        className="btn-solid mt-2 flex items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-extrabold"
      >
        <ShoppingCart className="h-3.5 w-3.5" />
        BUY NOW
      </button>

      <button
        onClick={() => onSetup(product)}
        className="mt-1.5 flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 py-2 text-[11px] font-extrabold text-white transition hover:bg-indigo-700 active:scale-[0.98]"
      >
        <FolderOpen className="h-3.5 w-3.5" />
        FILE &amp; SETUP
      </button>
    </article>
  );
}
