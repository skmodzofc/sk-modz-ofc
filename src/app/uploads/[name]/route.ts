import { NextResponse } from "next/server";
import { createReadStream } from "fs";
import { stat } from "fs/promises";
import path from "path";
import { Readable } from "stream";

const TYPES: Record<string, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
  svg: "image/svg+xml",
  apk: "application/vnd.android.package-archive",
  zip: "application/zip",
  rar: "application/x-rar-compressed",
  "7z": "application/x-7z-compressed",
  exe: "application/octet-stream",
  ipa: "application/octet-stream",
  obb: "application/octet-stream",
};
const DOWNLOAD_EXTS = new Set(["apk", "zip", "rar", "7z", "exe", "ipa", "obb"]);

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ name: string }> }
) {
  const { name } = await params;
  if (!name || name.includes("..") || !/^[A-Za-z0-9._-]+$/.test(name)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  const type = TYPES[ext];
  if (!type) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const filePath = path.join(process.cwd(), "data-uploads", name);
  try {
    const st = await stat(filePath);
    const stream = Readable.toWeb(createReadStream(filePath)) as ReadableStream;
    const headers: Record<string, string> = {
      "Content-Type": type,
      "Content-Length": String(st.size),
      "Cache-Control": "public, max-age=31536000, immutable",
    };
    if (DOWNLOAD_EXTS.has(ext)) {
      headers["Content-Disposition"] = `attachment; filename="${name}"`;
    }
    return new NextResponse(stream, { headers });
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
}
