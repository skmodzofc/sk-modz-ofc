import { requireActivated } from "@/lib/license";
import { getSessionUser } from "@/lib/auth";
import { getConfig } from "@/lib/config";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AuthModal from "@/components/AuthModal";
import MobileNav from "@/components/MobileNav";

export const dynamic = "force-dynamic";

export default async function TermsPage() {
  await requireActivated();
  const user = await getSessionUser();
  const cfg = await getConfig();
  const site = cfg.site_name || "SK MODZ OFC";

  return (
    <>
      <Header user={user} />
      <main className="mx-auto w-full max-w-3xl flex-1 px-3 pb-24 pt-10 sm:px-5 lg:pb-16">
        <h1 className="text-3xl font-extrabold tracking-tight">
          Terms of <span className="text-magenta">Service</span>
        </h1>
        <p className="mt-2 text-sm text-muted">Last updated: 21 November 2026</p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink-soft">
          <section>
            <h2 className="mb-1 text-base font-extrabold text-ink">Accounts</h2>
            <p>
              You are responsible for your {site} account and for keeping your login details
              safe. One person may not create accounts to abuse promotions, resell access, or
              disrupt the service. We may suspend accounts that break these terms.
            </p>
          </section>
          <section>
            <h2 className="mb-1 text-base font-extrabold text-ink">Products and delivery</h2>
            <p>
              Products sold here are digital licence keys and related digital goods. After a
              successful payment, keys are delivered instantly to your account where stock
              or server generation is available. If a delivery fails, wallet payments are
              refunded to your wallet automatically.
            </p>
          </section>
          <section>
            <h2 className="mb-1 text-base font-extrabold text-ink">Wallet</h2>
            <p>
              Wallet balance can be used only for purchases on this site and is not
              withdrawable as cash. Manual deposits (for example Binance) are credited after
              the payment is verified by the admin.
            </p>
          </section>
          <section>
            <h2 className="mb-1 text-base font-extrabold text-ink">Refunds</h2>
            <p>
              A delivered licence key that has been viewed cannot be returned. If a key does
              not work and cannot be replaced, contact support through the channels on this
              website and we will replace it or refund the wallet payment.
            </p>
          </section>
          <section>
            <h2 className="mb-1 text-base font-extrabold text-ink">Acceptable use</h2>
            <p>
              You agree to use purchased products only as permitted by their original
              publishers and by the law that applies to you. We are not responsible for
              consequences of misuse of a product after delivery.
            </p>
          </section>
          <section>
            <h2 className="mb-1 text-base font-extrabold text-ink">Changes</h2>
            <p>
              These terms may be updated from time to time; the current version is always
              posted on this page.
            </p>
          </section>
        </div>
      </main>
      <Footer />
      <MobileNav user={user} />
      <AuthModal />
    </>
  );
}
