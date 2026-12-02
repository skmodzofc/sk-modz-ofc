import { NextResponse } from "next/server";
import { getDriveAccessToken } from "@/lib/gdrive";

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
  let filename = (u.searchParams.get("name") || "").trim();
  let mime = filename.toLowerCase().endsWith(".apk")
    ? "application/vnd.android.package-archive"
    : "application/octet-stream";

  const filePromise = fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(id)}?alt=media`,
    { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }
  );

  let sizeHeader: string | null = null;
  if (!filename) {
    const [metaRes, fileRes] = await Promise.all([
      fetch(
        `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(id)}?fields=name,mimeType,size`,
        { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }
      ),
      filePromise,
    ]);
    if (metaRes.ok) {
      const meta = await metaRes.json().catch(() => null);
      if (meta?.name) filename = String(meta.name);
      if (meta?.mimeType) mime = String(meta.mimeType);
      if (meta?.size) sizeHeader = String(meta.size);
    }
    if (!fileRes.ok || !fileRes.body) {
      return NextResponse.json({ error: "Download failed." }, { status: fileRes.status === 404 ? 404 : 502 });
    }
    if (filename.toLowerCase().endsWith(".apk")) mime = "application/vnd.android.package-archive";
    const safeName = (filename || "app.apk").replace(/["\r\n]+/g, "_");
    const headers = new Headers();
    headers.set("Content-Type", mime);
    headers.set("Content-Disposition", `attachment; filename="${safeName}"`);
    const cl = sizeHeader || fileRes.headers.get("content-length");
    if (cl) headers.set("Content-Length", cl);
    headers.set("Cache-Control", "no-store");
    return new NextResponse(fileRes.body, { status: 200, headers });
  }

  const fileRes = await filePromise;
  if (!fileRes.ok || !fileRes.body) {
    return NextResponse.json({ error: "Download failed." }, { status: fileRes.status === 404 ? 404 : 502 });
  }
  const safeName = filename.replace(/["\r\n]+/g, "_");
  const headers = new Headers();
  headers.set("Content-Type", fileRes.headers.get("content-type") || mime);
  if (filename.toLowerCase().endsWith(".apk")) {
    headers.set("Content-Type", "application/vnd.android.package-archive");
  }
  headers.set("Content-Disposition", `attachment; filename="${safeName}"`);
  const cl = fileRes.headers.get("content-length");
  if (cl) headers.set("Content-Length", cl);
  headers.set("Cache-Control", "no-store");
  return new NextResponse(fileRes.body, { status: 200, headers });
}
