import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { getConfig } from "@/lib/config";

export async function GET(req: Request) {
  const gate = await requireAdmin("products");
  if ("error" in gate) return gate.error;

  const cfg = await getConfig();
  const clientId = (cfg.google_client_id || "").trim();
  if (!clientId) {
    return NextResponse.json({ error: "Set Google Client ID & Secret in Settings first." }, { status: 400 });
  }
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || "skmodz.com";
  const proto = host.includes("localhost") || host.startsWith("127.") ? "http" : "https";
  const redirectUri = `${proto}://${host}/api/admin/gdrive/callback`;

  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("redirect_uri", redirectUri);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "https://www.googleapis.com/auth/drive");
  url.searchParams.set("access_type", "offline");
  url.searchParams.set("prompt", "consent");

  return NextResponse.redirect(url.toString());
}
