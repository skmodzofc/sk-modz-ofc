import Link from "next/link";
import { requireActivated } from "@/lib/license";
import { KeyRound, ArrowRight, Vault } from "lucide-react";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { taka } from "@/lib/format";
import Header from "@/components/Header";
import AuthModal from "@/components/AuthModal";
import MobileNav from "@/components/MobileNav";
import LoginPrompt from "@/components/LoginPrompt";
import CopyKey from "@/components/CopyKey";
import AvatarPicker from "@/components/AvatarPicker";
import { SetupDownloadsButton } from "@/components/SetupDownloadsModal";

export const dynamic = "force-dynamic";

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ payment?: string }>;
}) {
  await requireActivated();
  const user = await getSessionUser();
  const { payment } = await searchParams;

  if (!user) {
    return (
      <>
        <Header user={null} />
        <main>
          <LoginPrompt text="Please login to view your profile and license keys." />
        </main>
        <MobileNav user={null} />
        <AuthModal />
      </>
    );
  }

  const keys = await db.licenseKey.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    });
  const orderIds = keys.map((k: any) => k.orderId).filter((x: any) => typeof x === "number");
  const ordRows = orderIds.length ? await db.order.findMany({ where: { id: { in: orderIds } }, select: { id: true, pspServer: true } }) : [];
  const srvMap = new Map(ordRows.map((o: any) => [o.id, o.pspServer]));
  const prodRows = await db.product.findMany({ select: { name: true, setupVideoUrl: true, apkFileUrl: true } });
  const prodMap = new Map(prodRows.map((p: any) => [p.name, p]));

  return (
    <>
      <Header user={user} />
      <main className="mx-auto w-full max-w-2xl px-3 pb-24 pt-10 sm:px-5 lg:pb-16">
        {payment === "success" && (
          <p className="mb-5 rounded-2xl bg-emerald-50 px-4 py-3 text-center text-sm font-semibold text-emerald-700">
            Payment successful — your license key is in your vault below.
          </p>
        )}

        <div className="text-center">
          <AvatarPicker name={user.name} avatarUrl={user.avatarUrl} size="lg" />
          <h1 className="mt-3 text-2xl font-extrabold">{user.name}</h1>
          <p className="text-sm text-muted">{user.email}</p>
          <div className="mt-3 flex justify-center gap-2">
            <span className="btn-gradient rounded-full px-4 py-1 text-[11px] font-bold tracking-wider">
              MEMBER
            </span>
            <span className="rounded-full border border-magenta px-4 py-1 text-[11px] font-bold tracking-wider text-magenta">
              VERIFIED
            </span>
          </div>
        </div>

        <Link
          href="/wallet"
          className="card-shadow mt-7 flex items-center justify-between rounded-[24px] bg-white p-5"
        >
          <span>
            <span className="block text-[11px] font-semibold tracking-[0.2em] text-muted">
              CURRENT BALANCE
            </span>
            <span className="mt-1 block text-3xl font-extrabold">
              {taka(user.walletBalance)}
            </span>
          </span>
          <span className="grid h-11 w-11 place-items-center rounded-full bg-teal-500 text-white">
            <ArrowRight className="h-5 w-5" />
          </span>
        </Link>

        <h2 className="mt-9 flex w-fit items-center gap-2 border-b-2 border-magenta pb-1 text-lg font-extrabold text-magenta">
          <KeyRound className="h-5 w-5" />
          My License Vault
        </h2>

        {keys.length === 0 ? (
          <div className="mt-5 rounded-[24px] border-2 border-dashed border-line bg-white/60 px-6 py-12 text-center">
            <Vault className="mx-auto h-9 w-9 text-muted" />
            <p className="mt-2 font-bold">Your Vault is Empty</p>
            <p className="mt-1 text-sm text-muted">
              No active keys found in your account.
            </p>
            <Link
              href="/"
              className="btn-gradient mt-4 inline-block rounded-full px-6 py-2.5 text-sm font-bold"
            >
              BROWSE MARKETPLACE
            </Link>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {keys.map((k) => {
              const ordId = (k as any).orderId as number | null | undefined;
              const srvNum = ordId ? srvMap.get(ordId) : null;
              const deliveryCode = 100000 + (ordId || k.id);
              const pMeta = prodMap.get(k.productName);
              return (
                <div
                  key={k.id}
                  className="card-shadow space-y-3 rounded-[24px] border border-line/80 bg-white p-4 sm:p-5"
                >
                  {/* Top Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-base font-extrabold text-ink">{k.productName}</span>
                      <span className="rounded-full bg-lav px-2.5 py-0.5 text-[11px] font-extrabold text-magenta">
                        {k.planLabel}
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold text-muted">
                      {new Date(k.createdAt).toLocaleDateString("en-GB", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>

                  {/* Delivery Product ID + Server Badges */}
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-800">
                      Delivery ID: #{deliveryCode}
                    </span>
                    {srvNum ? (
                      <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Server {srvNum}
                      </span>
                    ) : null}
                  </div>

                  {/* Clear Full-Width Key Box with Small Compact Copy Button */}
                  <div className="rounded-2xl border border-line bg-lav-soft/75 p-3">
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold uppercase tracking-widest text-muted">
                        License Key / Password
                      </span>
                      <CopyKey value={k.keyValue} compact />
                    </div>
                    <p className="select-all break-all font-mono text-sm font-extrabold tracking-wide text-ink">
                      {k.keyValue}
                    </p>
                  </div>

                  {/* Premium Setup & Downloads Action Bar */}
                  <div className="flex flex-wrap items-center gap-2">
                    <SetupDownloadsButton
                      productName={k.productName}
                      setupVideoUrl={pMeta?.setupVideoUrl}
                      apkFileUrl={pMeta?.apkFileUrl}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#b93eda] via-[#8b5cf6] to-[#6366f1] px-4 py-2.5 text-xs font-extrabold text-white shadow-[0_8px_20px_-6px_rgba(139,92,246,0.55)] transition hover:brightness-110 active:scale-[0.98]"
                    />
                    {/^SK[A-F0-9]{14}$/.test(String(k.keyValue).trim()) && (
                      <Link
                        href={`/temp-mail?id=${String(k.keyValue).trim()}`}
                        className="btn-gradient shrink-0 rounded-xl px-4 py-2.5 text-xs font-extrabold text-white shadow-sm"
                      >
                        Open Inbox
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
      <MobileNav user={user} />
      <AuthModal />
    </>
  );
}
