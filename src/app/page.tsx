import { getConfig } from "@/lib/config";
import { getPortalStockMap, isPlanInStockOnPortals } from "@/lib/pspStock";
import { db } from "@/lib/db";
import { requireActivated } from "@/lib/license";
import { getSessionUser } from "@/lib/auth";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ShopSection from "@/components/ShopSection";
import TopBuyers from "@/components/TopBuyers";
import AuthModal from "@/components/AuthModal";
import MobileNav from "@/components/MobileNav";
import type { ProductDTO } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  await requireActivated();
  const [user, products, buyers, settings, tempMails] = await Promise.all([
    getSessionUser(),
    db.product.findMany({
      where: { active: true },
      orderBy: { sort: "asc" },
      include: { plans: { orderBy: { sort: "asc" } } },
    }),
    db.topBuyer.findMany({ orderBy: { sort: "asc" } }),
    db.setting.findMany(),
    db.tempMailBackup.findMany().catch(() => []),
  ]);

  const tempMailStock = (tempMails || []).filter(
    (m: { sellable?: boolean; sold?: boolean }) => m.sellable === true && m.sold !== true
  ).length;

  const s = Object.fromEntries(settings.map((x: { key: string; value: string }) => [x.key, x.value]));
  const [cfgObj, portalStockMap] = await Promise.all([getConfig(), getPortalStockMap()]);

  const productDTOs: ProductDTO[] = products.map((p: any) => ({
    id: p.id,
    name: p.name,
    category: p.category,
    image: p.image,
    badge: p.badge,
    setupVideoUrl: p.setupVideoUrl ?? null,
    apkFileUrl: p.apkFileUrl ?? null,
    stockCount: (p.plans || []).some((pl: any) => pl.delivery === "TEMPMAIL")
      ? tempMailStock
      : undefined,
    plans: (p.plans || []).map((pl: any) => ({
      id: pl.id,
      label: pl.label,
      price: pl.price,
      available: pl.available,
      delivery: pl.delivery,
      hasSrv1: Boolean(pl.pspProductId),
      hasSrv2: Boolean((pl as any).pspProductId2),
      hasSrv3: Boolean((pl as any).pspProductId3),
        hasSrv4: Boolean((pl as any).pspProductId4),
        hasSrv5: Boolean((pl as any).pspProductId5),
    })),
  }));

  return (
    <>
      <Header user={user} />
      <main className="mx-auto w-full max-w-7xl flex-1 px-3 sm:px-5 overflow-x-clip">
        <ShopSection
          products={productDTOs}
          bannerImage={s.banner_image ?? ""}
          bannerLink={s.banner_link ?? "#"}
          bannerImage2={s.banner_image_2 ?? ""}
          bannerLink2={s.banner_link_2 ?? "#"}
          user={user}
        />
        <TopBuyers buyers={buyers} />
      </main>
      <Footer />
      <MobileNav user={user} />
      <AuthModal />
    </>
  );
}
