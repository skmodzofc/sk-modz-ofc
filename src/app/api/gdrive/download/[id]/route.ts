import { NextResponse } from "next/server";
import { getDriveAccessToken } from "@/lib/gdrive";

function mimeForName(name: string, fallback = "application/octet-stream") {
  const low = name.toLowerCase();
  if (low.endsWith(".apk") || low.endsWith(".apks")) return "application/vnd.android.package-archive";
  if (low.endsWith(".mp4")) return "video/mp4";
  if (low.endsWith(".mkv")) return "video/x-matroska";
  if (low.endsWith(".mov")) return "video/quicktime";
  if (low.endsWith(".webm")) return "video/webm";
  if (low.endsWith(".zip")) return "application/zip";
  return fallback;
}

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  if (!/^[A-Za-z0-9_-]{10,}$/.test(id)) {
    return NextResponse.json({ error: "Invalid file ID." }, { status: 400 });
  }
  const token = await getDriveAccessToken();
  if (!token) {
    return NextResponse.json({ error: "Drive storage unavailable." }, { status: 503 });
  }

  const u = new URL(req.url);
  let origName = (u.searchParams.get("name") || "").trim();
  const rangeHeader = req.headers.get("range");

  const driveHeaders: Record<string, string> = {
    Authorization: `Bearer ${token}`,
  };
  if (rangeHeader) driveHeaders["Range"] = rangeHeader;

  const [metaRes, fileRes] = await Promise.all([
    fetch(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(id)}?fields=name,mimeType,size`,
      { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }
    ),
    fetch(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(id)}?alt=media&acknowledgeAbuse=true`,
      { headers: driveHeaders, cache: "no-store" }
    ),
  ]);

  let sizeHeader: string | null = null;
  let metaMime = "application/octet-stream";
  if (metaRes.ok) {
    const meta = await metaRes.json().catch(() => null);
    if (!origName && meta?.name) origName = String(meta.name);
    if (meta?.mimeType) metaMime = String(meta.mimeType);
    if (meta?.size) sizeHeader = String(meta.size);
  }

  if ((!fileRes.ok && fileRes.status !== 206) || !fileRes.body) {
    return NextResponse.json(
      { error: "Download failed." },
      { status: fileRes.status === 404 ? 404 : 502 }
    );
  }

  const cleanOrig = (origName || "file.apk").replace(/["\r\n]+/g, "_");
  const asciiFallback = cleanOrig.replace(/[^\x20-\x7E]/g, "").trim() || "download.apk";

  const headers = new Headers();
  headers.set(
    "Content-Type",
    mimeForName(cleanOrig, fileRes.headers.get("content-type") || metaMime)
  );
  headers.set(
    "Content-Disposition",
    `attachment; filename="${asciiFallback}"; filename*=UTF-8''${encodeURIComponent(cleanOrig)}`
  );
  headers.set("Accept-Ranges", "bytes");
  const cr = fileRes.headers.get("content-range");
  if (cr) headers.set("Content-Range", cr);
  const cl = fileRes.headers.get("content-length") || (!rangeHeader ? sizeHeader : null);
  if (cl) headers.set("Content-Length", cl);
  headers.set("Cache-Control", "no-store");

  return new NextResponse(fileRes.body, { status: fileRes.status, headers });
}
