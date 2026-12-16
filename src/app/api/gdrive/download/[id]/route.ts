import { NextResponse } from "next/server";
const CF_WORKER_URL = "https://skmodz-dl.skmodzofc.workers.dev";
export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[A-Za-z0-9_-]{10,}$/.test(id)) return NextResponse.json({ error: "Invalid file ID." }, { status: 400 });
  const name = (new URL(req.url).searchParams.get("name") || "file.apk").trim();
  return NextResponse.redirect(CF_WORKER_URL + "/?id=" + encodeURIComponent(id) + "&name=" + encodeURIComponent(name), { status: 302 });
}
