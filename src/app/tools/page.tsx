// @ts-nocheck
import fs from "fs";
import path from "path";
import XiaomiTool from "./XiaomiTool";

export const dynamic = "force-dynamic";

export default function ToolsPage() {
  const html = fs.readFileSync(path.join(process.cwd(), "src/lib/xiaomi/index.html"), "utf8");
  const stylesHtml = [...html.matchAll(/<style[\s\S]*?<\/style>/gi)].map((m) => m[0]).join("\n");
  const headMatch = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const scripts: string[] = [];
  if (headMatch) {
    for (const m of headMatch[1].matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi)) {
      if (m[1].trim()) scripts.push(m[1]);
    }
  }
  let bodyHtml = bodyMatch ? bodyMatch[1] : "";
  bodyHtml = bodyHtml.replace(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi, (_, code) => {
    if (code.trim()) scripts.push(code);
    return "";
  });
  return <XiaomiTool stylesHtml={stylesHtml} bodyHtml={bodyHtml} scripts={scripts} />;
}
