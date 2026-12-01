import { db } from "@/lib/db";
import { requireActivated } from "@/lib/license";
import { getSessionUser } from "@/lib/auth";
import Header from "@/components/Header";
import AuthModal from "@/components/AuthModal";
import MobileNav from "@/components/MobileNav";
import ResetKeyForm from "@/components/ResetKeyForm";

export const dynamic = "force-dynamic";

export default async function ResetKeyPage() {
  await requireActivated();
  const user = await getSessionUser();
  const products = await db.product.findMany({
    where: { supportsReset: true, active: true },
    orderBy: { sort: "asc" },
    select: { id: true, name: true },
  });

  return (
    <>
      <Header user={user} />
      <main className="mx-auto w-full max-w-2xl px-3 pb-24 pt-10 sm:px-5 lg:pb-16">
        <div className="text-center">
          <span className="rounded-full bg-lav px-4 py-1.5 text-[11px] font-bold tracking-[0.18em] text-magenta">
            OFFICIAL HWID UNBIND PORTAL
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            LICENSE KEY <span className="text-magenta">RESET</span>
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            Instantly unbind your device from your purchased license and
            transfer it to a new device.
          </p>
        </div>

        <div className="mt-8">
          <ResetKeyForm products={products} />
        </div>
      </main>
      <MobileNav user={user} />
      <AuthModal />
    </>
  );
}
