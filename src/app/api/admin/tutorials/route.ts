import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";

export async function GET() {
  const gate = await requireAdmin();
  if ("error" in gate) return gate.error;
  const tutorials = await db.tutorial.findMany({ orderBy: { sort: "asc" } });
  return NextResponse.json({ tutorials });
}

export async function POST(req: Request) {
  const gate = await requireAdmin();
  if ("error" in gate) return gate.error;

  const body = await req.json().catch(() => null);
  const name = String(body?.name ?? "").trim();
  if (!name)
    return NextResponse.json({ error: "Name is required." }, { status: 400 });
  const count = await db.tutorial.count();
  const tutorial = await db.tutorial.create({
    data: {
      name,
      description: String(body?.description ?? ""),
      image: String(body?.image ?? ""),
      videoUrl: String(body?.videoUrl ?? ""),
      downloads: String(body?.downloads ?? "[]"),
      sort: count + 1,
    },
  });
  return NextResponse.json({ tutorial });
}
