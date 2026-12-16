import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { randomBytes } from "crypto";
import { isActivated } from "@/lib/license";
import { getConfig, googleReady } from "@/lib/config";
import { googleAuthUrl, getRequestOrigin } from "@/lib/google";

export async function GET(req: Request) {
  const origin = getRequestOrigin(req);
  if (!(await isActivated())) {
    return NextResponse.redirect(new URL("/activate", origin));
  }
  const cfg = await getConfig();
  if (!googleReady(cfg)) {
    return NextResponse.redirect(new URL("/?auth=google-off", origin));
  }
  const state = randomBytes(16).toString("hex");
  const store = await cookies();
  store.set("g_oauth_state", state, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 600,
    secure: process.env.COOKIE_SECURE === "1",
  });
  return NextResponse.redirect(googleAuthUrl(cfg.google_client_id, origin, state));
}
