import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ ids: [] });
  const keys = await db.licenseKey.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });
  const ids = keys
    .map((k: { keyValue: string; productName: string }) => {
      const m = String(k.keyValue || "").match(/SK[A-F0-9]{14}/);
      return m ? { id: m[0], label: k.productName } : null;
    })
    .filter(Boolean);
  return NextResponse.json({ ids });
}
