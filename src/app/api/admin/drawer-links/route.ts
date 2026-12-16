import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

export type AdminDrawerLink = {
  label: string;
  url: string;
};

const DEFAULT_LINKS: AdminDrawerLink[] = [
  { label: "Tools Site", url: "/tools" },
];

async function isAdmin() {
  const user = await getSessionUser();
  return Boolean(user && user.role === "ADMIN");
}

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  try {
    const row = await db.setting.findUnique({ where: { key: "admin_drawer_links" } });
    if (row?.value) {
      const parsed = JSON.parse(row.value) as AdminDrawerLink[];
      if (Array.isArray(parsed)) return NextResponse.json({ links: parsed });
    }
  } catch {
    /* fallback */
  }
  return NextResponse.json({ links: DEFAULT_LINKS });
}

export async function PUT(req: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json().catch(() => null);
  const links = body?.links as AdminDrawerLink[] | undefined;
  if (!Array.isArray(links)) {
    return NextResponse.json({ error: "Invalid links data." }, { status: 400 });
  }
  await db.setting.upsert({
    where: { key: "admin_drawer_links" },
    update: { value: JSON.stringify(links) },
    create: { key: "admin_drawer_links", value: JSON.stringify(links) },
  });
  return NextResponse.json({ ok: true, links });
}
