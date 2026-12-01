"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { X, ChevronRight, Download, PlaySquare } from "lucide-react";
import type { ProductDTO, SessionUser } from "@/lib/types";
import ProductCard from "./ProductCard";
import BuyModal from "./BuyModal";

const CATEGORIES = [
  { key: "all", label: "All" },
  { key: "root", label: "ROOT" },
  { key: "android-ios", label: "ANDROID + IOS" },
  { key: "non-root", label: "NON ROOT" },
  { key: "pc", label: "PC" },
  { key: "ios", label: "IOS" },
  { key: "gbox", label: "G BOX + E SING" },
  { key: "ff-guild", label: "FF GUILD BOT" },
  { key: "temp-mail", label: "MI ACCOUNT" },
];

export default function ShopSection({
  products,
  bannerImage,
  bannerLink,
  bannerImage2 = "",
  bannerLink2 = "#",
  user,
}: {
  products: ProductDTO[];
  bannerImage: string;
  bannerLink: string;
  bannerImage2?: string;
  bannerLink2?: string;
  user: SessionUser | null;
}) {
  const [cat, setCat] = useState("all");
  const [buy, setBuy] = useState<ProductDTO | null>(null);
  const [setupProd, setSetupProd] = useState<ProductDTO | null>(null);
  const [slide, setSlide] = useState(0);
  const touchX = useRef<number | null>(null);

  const banners = useMemo(() => {
    const list = [{ image: bannerImage, link: bannerLink || "#" }];
    if (bannerImage2?.trim()) {
      list.push({ image: bannerImage2.trim(), link: bannerLink2 || "#" });
    }
    return list.filter((b) => b.image);
  }, [bannerImage, bannerLink, bannerImage2, bannerLink2]);

  useEffect(() => {
    if (banners.length <= 1) return;
    const t = setInterval(() => {
      setSlide((s) => (s + 1) % banners.length);
    }, 4000);
    return () => clearInterval(t);
  }, [banners.length]);

  const visible = useMemo(
    () => (cat === "all" ? products : products.filter((p) => p.category === cat)),
    [cat, products]
  );

  return (
    <section className="pt-3">
      {banners.length > 0 && (
        <div
          className="card-shadow relative overflow-hidden rounded-[24px]"
          onTouchStart={(e) => {
            touchX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchX.current === null || banners.length <= 1) return;
            const dx = (e.changedTouches[0]?.clientX ?? 0) - touchX.current;
            if (dx < -40) setSlide((s) => (s + 1) % banners.length);
            else if (dx > 40) setSlide((s) => (s - 1 + banners.length) % banners.length);
            touchX.current = null;
          }}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${slide * 100}%)` }}
          >
            {banners.map((b, idx) => (
              <a key={idx} href={b.link} target="_blank" rel="noreferrer" className="block w-full shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.image} alt={`Banner ${idx + 1}`} className="w-full h-auto max-h-[340px] object-contain" />
              </a>
            ))}
          </div>
          {banners.length > 1 && (
            <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/35 px-2.5 py-1 backdrop-blur-sm">
              {banners.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setSlide(idx)}
                  className={`h-2 rounded-full transition-all ${slide === idx ? "w-5 bg-white" : "w-2 bg-white/50"}`}
                />
              ))}
            </div>
          )}
        </div>
      )}

      <div className="mt-10 flex items-center gap-4">
        <span className="h-px flex-1 bg-[#ddd3ee]" />
        <h2 className="text-center text-2xl font-extrabold tracking-tight sm:text-3xl">AVAILABLE VENDORS</h2>
        <span className="h-px flex-1 bg-[#ddd3ee]" />
      </div>

      <div className="mt-5 flex flex-wrap justify-center gap-2">
        {CATEGORIES.map((c) => (
          <button
            key={c.key}
            onClick={() => setCat(c.key)}
            className={`rounded-full px-4 py-2 text-[13px] font-bold ${
              cat === c.key ? "btn-gradient card-shadow" : "card-shadow bg-white text-ink-soft hover:text-magenta"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {visible.map((p) => (
          <ProductCard key={p.id} product={p} onBuy={setBuy} onSetup={setSetupProd} />
        ))}
      </div>

      {buy && <BuyModal product={buy} user={user} onClose={() => setBuy(null)} />}

      {setupProd && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/55 p-4 backdrop-blur-xs" onClick={() => setSetupProd(null)}>
          <div className="modal-pop w-full max-w-sm rounded-[24px] border-2 border-emerald-500/80 bg-[#152033] p-5 text-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold uppercase tracking-wide">{setupProd.name}</h3>
              <button type="button" onClick={() => setSetupProd(null)} className="grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white hover:bg-white/25" aria-label="Close">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3">
              <a
                href={setupProd.setupVideoUrl?.trim() || "/resources"}
                target={setupProd.setupVideoUrl?.trim() ? "_blank" : undefined}
                rel={setupProd.setupVideoUrl?.trim() ? "noreferrer" : undefined}
                className="flex items-center gap-3 rounded-2xl bg-red-600 px-4 py-3.5 text-sm font-extrabold text-white shadow transition hover:bg-red-700"
              >
                <PlaySquare className="h-5 w-5 shrink-0" />
                <span>SET-UP VIDEO</span>
                <ChevronRight className="ml-auto h-4 w-4" />
              </a>
              <a
                href={setupProd.apkFileUrl?.trim() || "/resources"}
                download={setupProd.apkFileUrl?.startsWith("/uploads/") ? true : undefined}
                target={setupProd.apkFileUrl?.trim() ? "_blank" : undefined}
                rel={setupProd.apkFileUrl?.trim() ? "noreferrer" : undefined}
                className="flex items-center gap-3 rounded-2xl bg-purple-600 px-4 py-3.5 text-sm font-extrabold text-white shadow transition hover:bg-purple-700"
              >
                <Download className="h-5 w-5 shrink-0" />
                <span>UPDATED APK / FILE</span>
                <ChevronRight className="ml-auto h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
