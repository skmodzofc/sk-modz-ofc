// @ts-nocheck
import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";
const SETTING_KEY = "sketchware_app_keys";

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

function genRandomKey() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const part = (n: number) => Array.from({ length: n }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
  return `SK-${part(4)}-${part(4)}`;
}

export async function GET() {
  const keys = await loadKeys();
  return NextResponse.json({ keys });
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const action = body.action || "create";
    let keys = await loadKeys();

    if (action === "create") {
      const count = Math.min(20, Math.max(1, Number(body.count || 1)));
      const maxDevices = Number(body.maxDevices ?? 1); // 0 = Unlimited
      const days = Number(body.days ?? 30); // 0 = Lifetime
      const customKey = String(body.customKey || "").trim();
      const note = String(body.note || "").trim();
      const expiresAt = days > 0 ? new Date(Date.now() + days * 86400000).toISOString() : null;

      const created: any[] = [];
      for (let i = 0; i < count; i++) {
        const keyStr = i === 0 && customKey ? customKey : genRandomKey();
        if (keys.some((k) => k.key === keyStr)) {
          if (customKey && count === 1) return NextResponse.json({ error: "এই পাসওয়ার্ড/কি আগে থেকেই আছে" }, { status: 400 });
          continue;
        }
        const entry = {
          id: `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
          key: keyStr,
          maxDevices,
          devices: [],
          status: "ACTIVE",
          days,
          expiresAt,
          note,
          createdAt: new Date().toISOString(),
          lastLoginAt: null,
        };
        created.push(entry);
        keys.unshift(entry);
      }
      await saveKeys(keys);
      return NextResponse.json({ ok: true, created, keys });
    }

    if (action === "reset_device") {
      keys = keys.map((k) => (k.id === body.id ? { ...k, devices: [] } : k));
      await saveKeys(keys);
      return NextResponse.json({ ok: true, keys });
    }

    if (action === "reset_password") {
      const newKey = String(body.newKey || "").trim() || genRandomKey();
      if (keys.some((k) => k.key === newKey && k.id !== body.id)) {
        return NextResponse.json({ error: "এই নতুন পাসওয়ার্ড আগে থেকেই আছে" }, { status: 400 });
      }
      keys = keys.map((k) => (k.id === body.id ? { ...k, key: newKey, devices: [] } : k));
      await saveKeys(keys);
      return NextResponse.json({ ok: true, newKey, keys });
    }

    if (action === "toggle_status") {
      keys = keys.map((k) => (k.id === body.id ? { ...k, status: k.status === "BANNED" ? "ACTIVE" : "BANNED" } : k));
      await saveKeys(keys);
      return NextResponse.json({ ok: true, keys });
    }

    if (action === "extend") {
      const addDays = Number(body.days || 30);
      keys = keys.map((k) => {
        if (k.id !== body.id) return k;
        const base = k.expiresAt && new Date(k.expiresAt).getTime() > Date.now() ? new Date(k.expiresAt).getTime() : Date.now();
        return { ...k, expiresAt: new Date(base + addDays * 86400000).toISOString() };
      });
      await saveKeys(keys);
      return NextResponse.json({ ok: true, keys });
    }

    if (action === "delete") {
      keys = keys.filter((k) => k.id !== body.id);
      await saveKeys(keys);
      return NextResponse.json({ ok: true, keys });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || "Server error" }, { status: 500 });
  }
}
