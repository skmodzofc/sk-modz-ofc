import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import { DEFAULT_FOOTER_COLUMNS, type FooterColumnItem } from "@/lib/footer";

async function isAdmin() {
  const user = await getSessionUser();
  return Boolean(user && user.role === "ADMIN");
}

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  try {
    const row = await db.setting.findUnique({ where: { key: "footer_links" } });
    if (row?.value) {
      const parsed = JSON.parse(row.value) as FooterColumnItem[];
      if (Array.isArray(parsed)) return NextResponse.json({ columns: parsed });
    }
  } catch {
    /* fallback */
  }
  return NextResponse.json({ columns: DEFAULT_FOOTER_COLUMNS });
}

export async function PUT(req: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const body = await req.json().catch(() => null);
  const columns = body?.columns as FooterColumnItem[] | undefined;
  if (!Array.isArray(columns)) {
    return NextResponse.json({ error: "Invalid columns data." }, { status: 400 });
  }
  await db.setting.upsert({
    where: { key: "footer_links" },
    update: { value: JSON.stringify(columns) },
    create: { key: "footer_links", value: JSON.stringify(columns) },
  });
  return NextResponse.json({ ok: true, columns });
}
