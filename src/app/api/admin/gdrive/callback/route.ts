import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { getConfig } from "@/lib/config";
import { saveDriveSetting } from "@/lib/gdrive";

export async function GET(req: Request) {
  const gate = await requireAdmin("products");
  if ("error" in gate) return gate.error;

  const u = new URL(req.url);
  const code = u.searchParams.get("code");
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || "skmodz.com";
  const proto = host.includes("localhost") || host.startsWith("127.") ? "http" : "https";
  const origin = `${proto}://${host}`;
  if (!code) return NextResponse.redirect(`${origin}/admin?gdrive=error`);

  const cfg = await getConfig();
  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: (cfg.google_client_id || "").trim(),
      client_secret: (cfg.google_client_secret || "").trim(),
      redirect_uri: `${origin}/api/admin/gdrive/callback`,
      grant_type: "authorization_code",
    }).toString(),
  });
  const td = await tokenRes.json().catch(() => null);
  if (!tokenRes.ok || !td?.refresh_token) {
    return NextResponse.redirect(`${origin}/admin?gdrive=no_refresh`);
  }

  await saveDriveSetting("gdrive_refresh_token", String(td.refresh_token));
  if (td.access_token) {
    const about = await fetch("https://www.googleapis.com/drive/v3/about?fields=user(emailAddress)", {
      headers: { Authorization: `Bearer ${td.access_token}` },
    }).then((r) => r.json()).catch(() => null);
    if (about?.user?.emailAddress) {
      await saveDriveSetting("gdrive_email", String(about.user.emailAddress));
    }
  }
  return NextResponse.redirect(`${origin}/admin?gdrive=connected`);
}
