import { NextResponse } from "next/server";
import { listDriveFiles } from "@/lib/gdrive";

export async function GET(req: Request) {
  const name = new URL(req.url).searchParams.get("name")?.trim();
  if (!name) return NextResponse.json({ files: [] });
  const files = await listDriveFiles(name).catch(() => []);
  return NextResponse.json({ files });
}
