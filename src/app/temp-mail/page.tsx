import { getSessionUser } from "@/lib/auth";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNav from "@/components/MobileNav";
import AuthModal from "@/components/AuthModal";
import MailOtpPortal from "@/components/MailOtpPortal";

export const dynamic = "force-dynamic";

export default async function TempMailPage() {
  const user = await getSessionUser();
  return (
    <>
      <Header user={user} />
      <main className="mx-auto w-full max-w-4xl flex-1 px-3 py-5 sm:px-5">
        <MailOtpPortal />
      </main>
      <Footer />
      <MobileNav user={user} />
      <AuthModal />
    </>
  );
}
