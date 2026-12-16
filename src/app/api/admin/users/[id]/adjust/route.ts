import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";

/** Manually credit (+) or debit (−) a user's wallet, with a ledger entry. */
export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const gate = await requireAdmin();
  if ("error" in gate) return gate.error;

  const id = Number((await params).id);
  const body = await req.json().catch(() => null);
  const amount = Number(body?.amount);
  const note = String(body?.note ?? "").trim() || "Admin adjustment";
  if (!Number.isInteger(amount) || amount === 0)
    return NextResponse.json(
      { error: "Enter a non-zero amount (use − for debit)." },
      { status: 400 }
    );

  const user = await db.user.findUnique({ where: { id } });
  if (!user)
    return NextResponse.json({ error: "User not found." }, { status: 404 });
  if (user.walletBalance + amount < 0)
    return NextResponse.json(
      { error: "Balance cannot go below zero." },
      { status: 400 }
    );

  const [updated] = await db.$transaction([
    db.user.update({
      where: { id },
      data: { walletBalance: { increment: amount } },
    }),
    db.walletTx.create({
      data: {
        userId: id,
        type: amount > 0 ? "DEPOSIT" : "EXPENSE",
        amount: Math.abs(amount),
        note,
      },
    }),
  ]);
  return NextResponse.json({ balance: updated.walletBalance });
}
