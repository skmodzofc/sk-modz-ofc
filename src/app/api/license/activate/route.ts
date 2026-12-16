import { NextResponse } from "next/server";
import { activateWithKey, isActivated } from "@/lib/license";

export async function POST(req: Request) {
  if (await isActivated()) return NextResponse.json({ ok: true, already: true });
  const body = await req.json().catch(() => null);
  const key = typeof body?.key === "string" ? body.key : "";
  const ok = await activateWithKey(key);
  if (!ok) {
    return NextResponse.json(
      { error: "Invalid activation key. Please check the key and try again." },
      { status: 401 }
    );
  }
  return NextResponse.json({ ok: true });
}
