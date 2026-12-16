// @ts-nocheck
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

const SETTING_KEY = "sketchware_app_keys";
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

async function loadKeys() {
  const row = await db.setting.findUnique({ where: { key: SETTING_KEY } });
  try {
    const arr = JSON.parse(row?.value || "[]");
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

async function saveKeys(arr: any[]) {
  await db.setting.upsert({
    where: { key: SETTING_KEY },
    update: { value: JSON.stringify(arr) },
    create: { key: SETTING_KEY, value: JSON.stringify(arr) },
  });
}

async function verifyKey(rawKey: string, rawHwid: string) {
  const key = String(rawKey || "").trim();
  const hwid = String(rawHwid || "").trim();
  if (!key) {
    return NextResponse.json({ ok: false, status: "ERROR", error: "Password / Key required" }, { status: 400, headers: CORS });
  }

  const keys = await loadKeys();
  const idx = keys.findIndex((k) => String(k.key).trim() === key);
  if (idx === -1) {
    return NextResponse.json({ ok: false, status: "INVALID", error: "Invalid Key or Password" }, { status: 401, headers: CORS });
  }

  const item = keys[idx];
  if (item.status === "BANNED") {
    return NextResponse.json({ ok: false, status: "BANNED", error: "This key has been disabled by Admin" }, { status: 403, headers: CORS });
  }

  if (item.expiresAt && new Date(item.expiresAt).getTime() < Date.now()) {
    return NextResponse.json({ ok: false, status: "EXPIRED", error: "Key has expired" }, { status: 403, headers: CORS });
  }

  const maxDev = Number(item.maxDevices ?? 1); // 0 = Unlimited, 1 = Single Device
  const devices: string[] = Array.isArray(item.devices) ? item.devices : [];

  if (maxDev > 0) {
    if (!hwid) {
      return NextResponse.json({ ok: false, status: "ERROR", error: "Device ID (hwid) required for 1-Device key" }, { status: 400, headers: CORS });
    }
    if (!devices.includes(hwid)) {
      if (devices.length >= maxDev) {
        return NextResponse.json(
          { ok: false, status: "DEVICE_LIMIT", error: `Device limit reached (${devices.length}/${maxDev}). Ask Admin to reset device.` },
          { status: 403, headers: CORS }
        );
      }
      devices.push(hwid);
    }
  } else if (hwid && !devices.includes(hwid)) {
    if (devices.length < 200) devices.push(hwid);
  }

  keys[idx] = { ...item, devices, lastLoginAt: new Date().toISOString() };
  await saveKeys(keys);

  return NextResponse.json(
    {
      ok: true,
      status: "SUCCESS",
      key: item.key,
      mode: maxDev === 0 ? "UNLIMITED" : "SINGLE_DEVICE",
      maxDevices: maxDev,
      devicesUsed: devices.length,
      expiresAt: item.expiresAt || null,
      note: item.note || "",
    },
    { status: 200, headers: CORS }
  );
}

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS });
}

export async function GET(req: Request) {
  const u = new URL(req.url);
  return verifyKey(u.searchParams.get("key") || u.searchParams.get("password") || "", u.searchParams.get("hwid") || u.searchParams.get("device") || "");
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  return verifyKey(body.key || body.password || "", body.hwid || body.device || "");
}
