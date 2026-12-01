import Link from "next/link";
import { requireActivated } from "@/lib/license";
import { ShieldAlert } from "lucide-react";
import { getSessionUser } from "@/lib/auth";
import Header from "@/components/Header";
import AuthModal from "@/components/AuthModal";
import LoginPrompt from "@/components/LoginPrompt";
import AdminPanel from "@/components/admin/AdminPanel";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  await requireActivated();
  const user = await getSessionUser();

  if (!user) {
    return (
      <>
        <Header user={null} />
        <main>
          <LoginPrompt text="Please login with the admin account to open the admin panel." />
        </main>
        <AuthModal />
      </>
    );
  }

  const isAdmin = user.role === "ADMIN";
  const isSub = user.role === "SUBADMIN";
  if (!isAdmin && !isSub) {
    return (
      <>
        <Header user={user} />
        <main className="mx-auto w-full max-w-md px-4 py-16 text-center">
          <ShieldAlert className="mx-auto h-12 w-12 text-offline" />
          <h1 className="mt-3 text-xl font-extrabold">Access Denied</h1>
          <p className="mt-1.5 text-sm text-muted">
            This account ({user.email}) is not an admin.
          </p>
          <Link
            href="/"
            className="btn-gradient mt-5 inline-block rounded-full px-6 py-2.5 text-sm font-bold"
          >
            BACK TO SHOP
          </Link>
        </main>
        <AuthModal />
      </>
    );
  }

  return (
    <>
      <Header user={user} />
      <AdminPanel adminName={user.name} adminEmail={user.email} adminRole={user.role} adminPerms={user.adminPerms || []} />
      <AuthModal />
    </>
  );
}
