import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/admin";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const gate = await requireAdmin();
  if ("error" in gate) return gate.error;

  const id = Number((await params).id);
  const body = await req.json().catch(() => null);
  const tutorial = await db.tutorial.update({
    where: { id },
    data: {
      name: String(body?.name ?? ""),
      description: String(body?.description ?? ""),
      image: String(body?.image ?? ""),
      videoUrl: String(body?.videoUrl ?? ""),
      downloads: String(body?.downloads ?? "[]"),
    },
  });
  return NextResponse.json({ tutorial });
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const gate = await requireAdmin();
  if ("error" in gate) return gate.error;

  const id = Number((await params).id);
  await db.tutorial.delete({ where: { id } }).catch(() => null);
  return NextResponse.json({ ok: true });
}
