import { NextResponse } from "next/server";
import { getConfig, googleReady } from "@/lib/config";

export async function GET() {
  const cfg = await getConfig();
  return NextResponse.json({ google: googleReady(cfg) });
}
