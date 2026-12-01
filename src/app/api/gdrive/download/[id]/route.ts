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
  let mime = "application/octet-stream";

  const metaRes = await fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(id)}?fields=name,mimeType,size`,
    { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }
  );
  if (!metaRes.ok) {
    return NextResponse.json({ error: "File not found." }, { status: 404 });
  }
  const meta = await metaRes.json().catch(() => null);
  if (!filename && meta?.name) filename = String(meta.name);
  if (meta?.mimeType) mime = String(meta.mimeType);
  if (filename.toLowerCase().endsWith(".apk")) mime = "application/vnd.android.package-archive";

  const fileRes = await fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(id)}?alt=media`,
    { headers: { Authorization: `Bearer ${token}` }, cache: "no-store" }
  );
  if (!fileRes.ok || !fileRes.body) {
    return NextResponse.json({ error: "Download failed." }, { status: 502 });
  }

  const safeName = (filename || "app.apk").replace(/["\r\n]+/g, "_");
  const headers = new Headers();
  headers.set("Content-Type", mime);
  headers.set("Content-Disposition", `attachment; filename="${safeName}"`);
  if (meta?.size) headers.set("Content-Length", String(meta.size));
  headers.set("Cache-Control", "no-store");
  return new NextResponse(fileRes.body, { status: 200, headers });
}
