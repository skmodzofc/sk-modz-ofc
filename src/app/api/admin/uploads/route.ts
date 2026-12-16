import { NextResponse } from "next/server";
import { readdir, stat, unlink } from "fs/promises";
import path from "path";
import { requireAdmin } from "@/lib/admin";
import { db } from "@/lib/db";
import { deleteDriveFile, listDriveFiles } from "@/lib/gdrive";

const FILE_EXTS = new Set(["apk", "zip", "rar", "7z", "exe", "ipa", "obb"]);

export async function GET() {
  const gate = await requireAdmin();
  if ("error" in gate) return gate.error;

  const files: Array<{ id?: string; name: string; url: string; size: number; mtime: number; folderName?: string }> = [];
  const driveFiles = await listDriveFiles().catch(() => []);
  for (const df of driveFiles) files.push(df);

  const dir = path.join(process.cwd(), "data-uploads");
  try {
    const names = await readdir(dir);
    for (const name of names) {
      const ext = name.split(".").pop()?.toLowerCase() ?? "";
      if (!FILE_EXTS.has(ext)) continue;
      const st = await stat(path.join(dir, name)).catch(() => null);
      if (!st || !st.isFile()) continue;
      files.push({ name, url: `/uploads/${name}`, size: st.size, mtime: st.mtimeMs });
    }
  } catch {}
  files.sort((a, b) => b.mtime - a.mtime);
  return NextResponse.json({ files });
}

export async function DELETE(req: Request) {
  const gate = await requireAdmin();
  if ("error" in gate) return gate.error;

  const body = await req.json().catch(() => null);
  const dir = path.join(process.cwd(), "data-uploads");

  if (body?.all) {
    const driveFiles = await listDriveFiles().catch(() => []);
    for (const df of driveFiles) {
      await deleteDriveFile(df.id).catch(() => false);
      await db.product.updateMany({ where: { apkFileUrl: df.url }, data: { apkFileUrl: null } });
    }
    try {
      const names = await readdir(dir);
      for (const name of names) {
        const ext = name.split(".").pop()?.toLowerCase() ?? "";
        if (!FILE_EXTS.has(ext)) continue;
        await unlink(path.join(dir, name)).catch(() => null);
        await db.product.updateMany({ where: { apkFileUrl: `/uploads/${name}` }, data: { apkFileUrl: null } });
      }
    } catch {}
    return NextResponse.json({ ok: true });
  }

  if (body?.id) {
    const gid = String(body.id).trim();
    await deleteDriveFile(gid).catch(() => false);
    await db.product.updateMany({ where: { apkFileUrl: { contains: gid } }, data: { apkFileUrl: null } });
    return NextResponse.json({ ok: true });
  }

  const name = String(body?.name ?? "").trim();
  if (!name || name.includes("..") || !/^[A-Za-z0-9._-]+$/.test(name)) {
    return NextResponse.json({ error: "Invalid file name." }, { status: 400 });
  }
  await unlink(path.join(dir, name)).catch(() => null);
  await db.product.updateMany({ where: { apkFileUrl: `/uploads/${name}` }, data: { apkFileUrl: null } });
  return NextResponse.json({ ok: true });
}
