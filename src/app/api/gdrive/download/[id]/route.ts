import { NextResponse } from "next/server";
import { db } from "@/lib/db";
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

  // If GDrive API Key is set, make file link-readable and redirect to Google's 100MB/s CDN (zero virus warning!)
  const keyRow = await db.setting.findUnique({ where: { key: "gdrive_api_key" } }).catch(() => null);
  const apiKey = (keyRow?.value || process.env.GDRIVE_API_KEY || "").trim();
  if (apiKey) {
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
        const directApiCdn = `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(id)}?alt=media&key=${encodeURIComponent(apiKey)}`;
        return NextResponse.redirect(directApiCdn, { status: 302 });
      }
    } catch {}
  }

  // Fallback stream through server
  const u = new URL(req.url);
  let filename = (u.searchParams.get("name") || "").trim();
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

  const safeName = (filename || "file.apk").replace(/["\r\n]+/g, "_");
  const headers = new Headers();
  headers.set("Content-Type", mimeForName(safeName, fileRes.headers.get("content-type") || "application/octet-stream"));
  headers.set("Content-Disposition", `attachment; filename="${safeName}"`);
  headers.set("Accept-Ranges", "bytes");
  const cr = fileRes.headers.get("content-range");
  if (cr) headers.set("Content-Range", cr);
  const cl = fileRes.headers.get("content-length");
  if (cl) headers.set("Content-Length", cl);
  headers.set("Cache-Control", "no-store");
  return new NextResponse(fileRes.body, { status: fileRes.status, headers });
}
