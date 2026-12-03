import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { syncTelegramChannels } from "@/lib/tgSync";

export async function POST(req: Request) {
  const admin = await requireAdmin().catch(() => null);
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const productId = body.productId !== undefined ? Number(body.productId) : undefined;
  const res = await syncTelegramChannels(productId);
  return NextResponse.json(res);
}
