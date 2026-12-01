import { ArrowDownCircle, ArrowUpCircle, Inbox } from "lucide-react";
import { requireActivated } from "@/lib/license";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { getConfig } from "@/lib/config";
import { taka } from "@/lib/format";
import Header from "@/components/Header";
import AuthModal from "@/components/AuthModal";
import MobileNav from "@/components/MobileNav";
import LoginPrompt from "@/components/LoginPrompt";
import AddMoneyModal from "@/components/AddMoneyModal";

export const dynamic = "force-dynamic";

export default async function WalletPage({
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
          <LoginPrompt text="Please login to view your wallet and add money." />
        </main>
        <MobileNav user={null} />
        <AuthModal />
      </>
    );
  }

  const cfg = await getConfig();
  const txs = await db.walletTx.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 30,
  });
  const lastDeposit = txs.find((t) => t.type === "DEPOSIT");
  const lastExpense = txs.find((t) => t.type === "EXPENSE");

  return (
    <>
      <Header user={user} />
      <main className="mx-auto w-full max-w-5xl px-3 pb-24 pt-8 sm:px-5 lg:pb-16">
        <p className="text-xs font-bold tracking-[0.25em] text-magenta">
          FINANCIAL VAULT
        </p>
        <h1 className="mt-1 text-4xl font-extrabold tracking-tight">
          MY <span className="text-magenta">Wallet</span>
        </h1>

        {payment === "success" && (
          <p className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
            Deposit successful — your wallet balance has been updated.
          </p>
        )}
        {(payment === "failed" || payment === "cancelled") && (
          <p className="mt-4 rounded-2xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-600">
            The deposit was not completed. No money was added.
          </p>
        )}

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="card-shadow rounded-[24px] bg-white p-5">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-muted">
              CURRENT BALANCE
            </p>
            <p className="mt-1.5 text-3xl font-extrabold">
              {taka(user.walletBalance)}
            </p>
            <div className="mt-3">
              <AddMoneyModal binanceId={cfg.binance_id} />
            </div>
          </div>

          <div className="card-shadow rounded-[24px] bg-white p-5">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-emerald-100 text-emerald-600">
              <ArrowUpCircle className="h-6 w-6" />
            </span>
            <p className="mt-3 text-[11px] font-semibold tracking-[0.2em] text-muted">
              RECENT DEPOSIT
            </p>
            <p className="mt-1 text-2xl font-extrabold text-emerald-600">
              {taka(lastDeposit?.amount ?? 0)}
            </p>
          </div>

          <div className="card-shadow rounded-[24px] bg-white p-5">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-rose-100 text-rose-500">
              <ArrowDownCircle className="h-6 w-6" />
            </span>
            <p className="mt-3 text-[11px] font-semibold tracking-[0.2em] text-muted">
              RECENT EXPENSE
            </p>
            <p className="mt-1 text-2xl font-extrabold text-rose-500">
              {taka(lastExpense?.amount ?? 0)}
            </p>
          </div>
        </div>

        <h2 className="mt-10 w-fit border-b-2 border-magenta pb-1 text-lg font-extrabold text-magenta">
          Activity Log
        </h2>

        {txs.length === 0 ? (
          <div className="mt-5 rounded-[24px] border-2 border-dashed border-line bg-white/60 px-6 py-12 text-center">
            <Inbox className="mx-auto h-9 w-9 text-muted" />
            <p className="mt-2 font-bold">No activity yet</p>
            <p className="mt-1 text-sm text-muted">
              Your transactions will appear here once you make a deposit or
              purchase.
            </p>
          </div>
        ) : (
          <div className="card-shadow mt-5 divide-y divide-line rounded-[24px] bg-white">
            {txs.map((tx) => (
              <div key={tx.id} className="flex items-center gap-3 px-5 py-3.5">
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${
                    tx.type === "DEPOSIT"
                      ? "bg-emerald-100 text-emerald-600"
                      : "bg-rose-100 text-rose-500"
                  }`}
                >
                  {tx.type === "DEPOSIT" ? (
                    <ArrowUpCircle className="h-5 w-5" />
                  ) : (
                    <ArrowDownCircle className="h-5 w-5" />
                  )}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">
                    {tx.note || (tx.type === "DEPOSIT" ? "Deposit" : "Expense")}
                  </span>
                  <span className="block text-xs text-muted">
                    {new Date(tx.createdAt).toLocaleString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </span>
                </span>
                <span
                  className={`font-extrabold ${
                    tx.type === "DEPOSIT" ? "text-emerald-600" : "text-rose-500"
                  }`}
                >
                  {tx.type === "DEPOSIT" ? "+" : "−"}
                  {taka(tx.amount)}
                </span>
              </div>
            ))}
          </div>
        )}
      </main>
      <MobileNav user={user} />
      <AuthModal />
    </>
  );
}
