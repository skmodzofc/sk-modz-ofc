"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { X, ChevronRight, Download, PlaySquare, Loader2, FileArchive } from "lucide-react";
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
  const [driveFiles, setDriveFiles] = useState<{ id: string; name: string; url: string; size: number }[]>([]);
  const [loadingDriveFiles, setLoadingDriveFiles] = useState(false);
  const [downloadingAll, setDownloadingAll] = useState(false);

  useEffect(() => {
    if (!setupProd) {
      setDriveFiles([]);
      setLoadingDriveFiles(false);
      setDownloadingAll(false);
      return;
    }
    let active = true;
    setLoadingDriveFiles(true);
    fetch(`/api/gdrive/product-files?name=${encodeURIComponent(setupProd.name)}`)
      .then((r) => r.json())
      .then((d) => {
        if (active) setDriveFiles(Array.isArray(d.files) ? d.files : []);
      })
      .catch(() => {
        if (active) setDriveFiles([]);
      })
      .finally(() => {
        if (active) setLoadingDriveFiles(false);
      });
    return () => {
      active = false;
    };
  }, [setupProd]);

  const downloadAllDriveFiles = () => {
    if (driveFiles.length === 0) return;
    setDownloadingAll(true);
    driveFiles.forEach((f, idx) => {
      setTimeout(() => {
        const a = document.createElement("a");
        a.href = f.url;
        a.download = f.name;
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        if (idx === driveFiles.length - 1) {
          setTimeout(() => setDownloadingAll(false), 700);
        }
      }, idx * 250);
    });
  };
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
    <section className="pt-1">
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
          <ProductCard key={p.id} product={p} onBuy={setBuy} />
        ))}
      </div>

      {buy && <BuyModal product={buy} user={user} onClose={() => setBuy(null)} />}

      </section>
  );
}
