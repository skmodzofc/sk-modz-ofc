import { requireActivated } from "@/lib/license";
import { getSessionUser } from "@/lib/auth";
import { getConfig } from "@/lib/config";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AuthModal from "@/components/AuthModal";
import MobileNav from "@/components/MobileNav";

export const dynamic = "force-dynamic";

export default async function PrivacyPage() {
  await requireActivated();
  const user = await getSessionUser();
  const cfg = await getConfig();
  const site = cfg.site_name || "SK MODZ OFC";

  return (
    <>
      <Header user={user} />
      <main className="mx-auto w-full max-w-3xl flex-1 px-3 pb-24 pt-10 sm:px-5 lg:pb-16">
        <h1 className="text-3xl font-extrabold tracking-tight">
          Privacy <span className="text-magenta">Policy</span>
        </h1>
        <p className="mt-2 text-sm text-muted">Last updated: 21 November 2026</p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink-soft">
          <section>
            <h2 className="mb-1 text-base font-extrabold text-ink">Information we collect</h2>
            <p>
              When you create an account on {site}, we collect your name and email address.
              If you sign in with Google, we receive your name, email address and a unique
              Google account identifier from Google — we never receive your Google password.
              We also store your orders, wallet balance and transaction history so the shop
              can deliver your purchases and show them in your account.
            </p>
          </section>
          <section>
            <h2 className="mb-1 text-base font-extrabold text-ink">How we use your information</h2>
            <p>
              Your information is used only to run this shop: creating and securing your
              account, processing orders and payments, delivering licence keys, preventing
              fraud and abuse, and answering your support requests. We do not sell your
              personal information to anyone.
            </p>
          </section>
          <section>
            <h2 className="mb-1 text-base font-extrabold text-ink">Payments</h2>
            <p>
              Online payments are processed by the payment gateway shown at checkout. Your
              payment details are handled by that gateway under its own privacy policy; this
              site does not store your card or mobile-banking credentials.
            </p>
          </section>
          <section>
            <h2 className="mb-1 text-base font-extrabold text-ink">Cookies</h2>
            <p>
              We use a single essential cookie to keep you signed in. It contains no
              advertising or tracking data. Signing out removes it.
            </p>
          </section>
          <section>
            <h2 className="mb-1 text-base font-extrabold text-ink">Data sharing</h2>
            <p>
              We share information only where it is required to complete your order (for
              example with the payment gateway) or where the law requires it. Google sign-in
              is provided by Google; Google&apos;s handling of your data is described in
              Google&apos;s own privacy policy.
            </p>
          </section>
          <section>
            <h2 className="mb-1 text-base font-extrabold text-ink">Your choices</h2>
            <p>
              You may ask us to correct or delete your account information at any time
              through the contact channels listed on this website. Deleting your account
              removes your profile; order records may be kept where needed for accounting
              and fraud prevention.
            </p>
          </section>
          <section>
            <h2 className="mb-1 text-base font-extrabold text-ink">Changes</h2>
            <p>
              If this policy changes, the updated version will be posted on this page with a
              new date.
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
