import { NextResponse } from "next/server";
import { getConfig } from "@/lib/config";
import { DEFAULT_FOOTER_COLUMNS, type FooterColumnItem } from "@/lib/footer";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const cfg = await getConfig();
    if (cfg.footer_links) {
      const parsed = JSON.parse(cfg.footer_links) as FooterColumnItem[];
      if (Array.isArray(parsed)) {
        return NextResponse.json(
          { columns: parsed },
          { headers: { "Cache-Control": "public, max-age=15, stale-while-revalidate=60" } }
        );
      }
    }
  } catch {
    /* fallback */
  }
  return NextResponse.json({ columns: DEFAULT_FOOTER_COLUMNS });
}
