// @ts-nocheck
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

export async function GET() {
  const htmlPath = path.join(process.cwd(), "src/lib/zerox/admin.html");
  if (!fs.existsSync(htmlPath)) {
    return new Response("ZEROX admin.html not found", { status: 404 });
  }
  const html = fs.readFileSync(htmlPath, "utf8");
  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Frame-Options": "SAMEORIGIN",
    },
  });
}
