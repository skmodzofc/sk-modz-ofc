import { NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { randomBytes } from "crypto";
import { requireAdmin } from "@/lib/admin";
import { getConfig } from "@/lib/config";
import { uploadToDrive } from "@/lib/gdrive";

const IMAGE_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/svg+xml": "svg",
};
const FILE_EXTS = new Set(["apk", "zip", "rar", "7z", "exe", "ipa", "obb"]);
const MAX_IMAGE = 5 * 1024 * 1024;
const MAX_FILE = 100 * 1024 * 1024;

export async function POST(req: Request) {
  const gate = await requireAdmin();
  if ("error" in gate) return gate.error;

  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file received." }, { status: 400 });
  }

  const rawExt = file.name.split(".").pop()?.toLowerCase() ?? "";
  const imgExt = IMAGE_TYPES[file.type];
  const isPkg = FILE_EXTS.has(rawExt);

  if (!imgExt && !isPkg) {
    return NextResponse.json(
      { error: "Allowed: PNG, JPG, WEBP, GIF, SVG, APK, ZIP, RAR, 7Z, EXE, IPA, OBB." },
      { status: 400 }
    );
  }
  if (imgExt && !isPkg && file.size > MAX_IMAGE) {
    return NextResponse.json({ error: "Image is larger than 5 MB." }, { status: 400 });
  }
  if (isPkg && file.size > MAX_FILE) {
    return NextResponse.json({ error: "File is larger than 100 MB." }, { status: 400 });
  }

  const target = String(form?.get("target") || "");
  const productName = String(form?.get("productName") || "");
  if (isPkg && target === "gdrive") {
    const cfg = await getConfig();
    if (cfg.gdrive_refresh_token) {
      try {
        const uploaded = await uploadToDrive(file, productName);
        return NextResponse.json({ url: uploaded.url, gdriveId: uploaded.id, name: uploaded.name, size: uploaded.size });
      } catch (e) {
        return NextResponse.json({ error: e instanceof Error ? e.message : "Google Drive upload failed." }, { status: 500 });
      }
    }
  }

  const ext = isPkg ? rawExt : imgExt;
  const base = file.name
    .replace(/\.[^.]+$/, "")
    .replace(/[^A-Za-z0-9_-]+/g, "_")
    .slice(0, 32);
  const name = isPkg
    ? `${base || "file"}-${randomBytes(3).toString("hex")}.${ext}`
    : `${Date.now()}-${randomBytes(4).toString("hex")}.${ext}`;

  const dir = path.join(process.cwd(), "data-uploads");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return NextResponse.json({ url: `/uploads/${name}` });
}
