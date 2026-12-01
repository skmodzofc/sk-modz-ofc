import { NextResponse } from "next/server";
import { getConfig } from "@/lib/config";

export const dynamic = "force-dynamic";

export async function GET() {
  const cfg = await getConfig();
  return NextResponse.json(
    {
      enabled: cfg.checkout_notice_enabled !== "false",
      title: cfg.checkout_notice_title || "Rules & Conditions",
      body:
        cfg.checkout_notice_body ||
        "✅ NOTE: All keys are verified and delivered instantly.\n⚠️ এটি কেনার সময় নিজ দায়িত্বে নিবেন। কারণ লগইন Key রিফান্ড করা যায় না, ধন্যবাদ।",
    },
    { headers: { "Cache-Control": "public, max-age=15, stale-while-revalidate=60" } }
  );
}
