import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getDriveAccessToken } from "@/lib/gdrive";

const CF_WORKER_URL = "https://skmodz-dl.skmodzofc.workers.dev";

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
  const safeName = (u.searchParams.get("name") || "file.apk").trim().replace(/["\r\n]+/g, "_");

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
        const workerDl = `${CF_WORKER_URL}/?id=${encodeURIComponent(id)}&name=${encodeURIComponent(safeName)}&key=${encodeURIComponent(apiKey)}`;
        return NextResponse.redirect(workerDl, { status: 302 });
      }
    } catch {}
  }

  // Fallback stream through server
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

  const headers = new Headers();
  headers.set("Content-Type", fileRes.headers.get("content-type") || "application/octet-stream");
  headers.set("Content-Disposition", `attachment; filename="${safeName}"`);
  headers.set("Accept-Ranges", "bytes");
  const cr = fileRes.headers.get("content-range");
  if (cr) headers.set("Content-Range", cr);
  const cl = fileRes.headers.get("content-length");
  if (cl) headers.set("Content-Length", cl);
  headers.set("Cache-Control", "no-store");
  return new NextResponse(fileRes.body, { status: fileRes.status, headers });
}
