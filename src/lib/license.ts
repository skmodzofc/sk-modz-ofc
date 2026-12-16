import { NextResponse } from "next/server";

export async function isActivated(): Promise<boolean> {
  return true;
}

export async function activateWithKey(key?: string): Promise<boolean> {
  void key;
  return true;
}

export async function licenseGuard(): Promise<NextResponse | null> {
  return null;
}

export async function requireActivated(): Promise<void> {
  return;
}
