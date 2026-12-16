import { NextResponse } from "next/server";
import { getSessionUser } from "./auth";
import { licenseGuard } from "./license";
import type { SessionUser } from "./types";

export async function requireAdmin(perm?: string): Promise<
  { user: SessionUser } | { error: NextResponse }
> {
  const blocked = await licenseGuard();
  if (blocked) return { error: blocked };
  const user = await getSessionUser();
  if (!user) {
    return { error: NextResponse.json({ error: "Login required." }, { status: 401 }) };
  }
  if (user.role === "ADMIN") {
    return { user };
  }

  if (user.role === "SUBADMIN") {
    if (!perm || !Array.isArray(user.adminPerms) || !user.adminPerms.includes(perm)) {
      return { error: NextResponse.json({ error: "Permission denied for this section." }, { status: 403 }) };
    }
    return { user };
  }

  return { error: NextResponse.json({ error: "Admin only." }, { status: 403 }) };
}
