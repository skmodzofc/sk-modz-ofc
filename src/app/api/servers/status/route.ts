import { NextResponse } from "next/server";
import { getConfig, pspReady } from "@/lib/config";

export const dynamic = "force-dynamic";

export async function GET() {
  const cfg = await getConfig();
  return NextResponse.json({
    servers: [
      { id: 1, delivery: "PSP", label: "Server 1", online: pspReady(cfg, 1) },
      { id: 2, delivery: "PSP2", label: "Server 2", online: pspReady(cfg, 2) },
      { id: 3, delivery: "PSP3", label: "Server 3", online: pspReady(cfg, 3) },
      { id: 4, delivery: "PSP4", label: "Delta mod", online: pspReady(cfg, 4) },
      { id: 5, delivery: "PSP5", label: "Rox mods", online: pspReady(cfg, 5) },
    ],
  });
}
