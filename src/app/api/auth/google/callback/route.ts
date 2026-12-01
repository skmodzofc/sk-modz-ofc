import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { isActivated } from "@/lib/license";
import { getConfig, googleReady } from "@/lib/config";
import { exchangeGoogleCode, getRequestOrigin } from "@/lib/google";
import { db } from "@/lib/db";
import { isEmailBanned } from "@/lib/ban";
import { createSession } from "@/lib/auth";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const origin = getRequestOrigin(req);
  const home = (flag: string) => NextResponse.redirect(new URL(`/?auth=${flag}`, origin));

  if (!(await isActivated())) {
    return NextResponse.redirect(new URL("/activate", origin));
  }
  const cfg = await getConfig();
  if (!googleReady(cfg)) return home("google-off");

  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const store = await cookies();
  const savedState = store.get("g_oauth_state")?.value;
  store.delete("g_oauth_state");
  if (!code || !state || !savedState || state !== savedState) return home("google-failed");

  const profile = await exchangeGoogleCode(
    code,
    cfg.google_client_id,
    cfg.google_client_secret,
    origin
  );
  if (!profile) return home("google-failed");
  if (await isEmailBanned(profile.email)) return home("banned");

  let user = await db.user.findUnique({ where: { googleId: profile.sub } });
  if (!user) {
    const byEmail = await db.user.findUnique({ where: { email: profile.email } });
    if (byEmail) {
      user = await db.user.update({
        where: { id: byEmail.id },
        data: { googleId: profile.sub },
      });
    } else {
      user = await db.user.create({
        data: {
          name: profile.name,
          email: profile.email,
          googleId: profile.sub,
          passwordHash: null,
        },
      });
    }
  }

  await createSession(user.id);
  return home("google-ok");
}
