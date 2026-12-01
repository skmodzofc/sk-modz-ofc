import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";

async function getStats() {
  const sizeRows = await db.$queryRawUnsafe<Array<{ bytes: bigint | number }>>(
    `SELECT pg_database_size(current_database())::bigint AS bytes`
  );
  const tableRows = await db.$queryRawUnsafe<
    Array<{ name: string; bytes: bigint | number; rows: bigint | number }>
  >(
    `SELECT relname AS name, pg_total_relation_size(relid)::bigint AS bytes, n_live_tup::bigint AS rows FROM pg_stat_user_tables ORDER BY bytes DESC LIMIT 8`
  );
  return {
    totalBytes: Number(sizeRows[0]?.bytes ?? 0),
    tables: tableRows.map((t) => ({
      name: t.name,
      bytes: Number(t.bytes ?? 0),
      rows: Number(t.rows ?? 0),
    })),
  };
}

export async function GET() {
  const gate = await requireAdmin("overview");
  if ("error" in gate) return gate.error;
  try {
    return NextResponse.json(await getStats());
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Failed to inspect Neon DB" },
      { status: 500 }
    );
  }
}

export async function POST() {
  const gate = await requireAdmin("overview");
  if ("error" in gate) return gate.error;
  try {
    const d24 = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const d48 = new Date(Date.now() - 48 * 60 * 60 * 1000);
    const d30 = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    const [pDel, oDel, kDel] = await Promise.all([
      db.paymentIntent.deleteMany({
        where: { status: { in: ["PENDING", "FAILED"] }, createdAt: { lt: d24 } },
      }),
      db.order.deleteMany({
        where: { status: { in: ["PENDING", "FAILED"] }, createdAt: { lt: d48 } },
      }),
      db.keyReset.deleteMany({ where: { createdAt: { lt: d30 } } }),
    ]);

    try {
      await db.$executeRawUnsafe(`VACUUM ANALYZE`);
    } catch {}

    const cleaned = pDel.count + oDel.count + kDel.count;
    const stats = await getStats();
    return NextResponse.json({ cleaned, ...stats });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "Cleanup failed" },
      { status: 500 }
    );
  }
}
