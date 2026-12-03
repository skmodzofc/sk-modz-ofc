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

  // Ensure file is link-accessible so customer downloads directly from Google's high-speed CDN
  try {
    const permRes = await fetch(
      `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(id)}/permissions`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ role: "reader", type: "anyone" }),
        cache: "no-store",
      }
    );
    if (permRes.ok || permRes.status === 409) {
      const cdnUrl = `https://drive.usercontent.google.com/download?id=${encodeURIComponent(id)}&export=download&confirm=t`;
      return NextResponse.redirect(cdnUrl, { status: 302 });
    }
  } catch {}

  // Fallback proxy stream if permission call fails
  const rangeHeader = req.headers.get("range");
  const driveHeaders: Record<string, string> = { Authorization: `Bearer ${token}` };
  if (rangeHeader) driveHeaders["Range"] = rangeHeader;

  const fileRes = await fetch(
    `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(id)}?alt=media`,
    { headers: driveHeaders, cache: "no-store" }
  );
  if ((!fileRes.ok && fileRes.status !== 206) || !fileRes.body) {
    return NextResponse.json({ error: "Download failed." }, { status: 502 });
  }
  const filename = (new URL(req.url).searchParams.get("name") || "file.apk").replace(/["\r\n]+/g, "_");
  const headers = new Headers();
  headers.set("Content-Type", fileRes.headers.get("content-type") || "application/octet-stream");
  headers.set("Content-Disposition", `attachment; filename="${filename}"`);
  headers.set("Accept-Ranges", "bytes");
  const cr = fileRes.headers.get("content-range");
  if (cr) headers.set("Content-Range", cr);
  const cl = fileRes.headers.get("content-length");
  if (cl) headers.set("Content-Length", cl);
  return new NextResponse(fileRes.body, { status: fileRes.status, headers });
}
