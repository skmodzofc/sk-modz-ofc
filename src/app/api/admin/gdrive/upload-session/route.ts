import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/admin";
import { ensureProductFolder, getDriveAccessToken } from "@/lib/gdrive";

export async function POST(req: Request) {
  const admin = await requireAdmin().catch(() => null);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const fileName = String(body?.fileName || "").trim();
  const productName = String(body?.productName || "").trim();
  const mimeType = String(body?.mimeType || "application/octet-stream").trim() || "application/octet-stream";
  const size = Number(body?.size || 0);

  if (!fileName) {
    return NextResponse.json({ error: "Missing fileName" }, { status: 400 });
  }

  const token = await getDriveAccessToken();
  if (!token) {
    return NextResponse.json({ error: "Google Drive not connected" }, { status: 503 });
  }

  const folderId = await ensureProductFolder(token, productName);
  const origin = req.headers.get("origin") || new URL(req.url).origin;

  const headers: Record<string, string> = {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json; charset=UTF-8",
    "X-Upload-Content-Type": mimeType,
    Origin: origin,
  };
  if (size > 0) headers["X-Upload-Content-Length"] = String(size);

  const res = await fetch(
    "https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,name",
    {
      method: "POST",
      headers,
      body: JSON.stringify({
        name: fileName,
        parents: [folderId],
      }),
    }
  );

  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    return NextResponse.json(
      { error: `Drive session error (${res.status}): ${txt.slice(0, 120)}` },
      { status: 502 }
    );
  }

  const sessionUri = res.headers.get("location");
  if (!sessionUri) {
    return NextResponse.json({ error: "No upload session URI returned" }, { status: 502 });
  }

  return NextResponse.json({ sessionUri });
}
