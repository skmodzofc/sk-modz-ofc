// @ts-nocheck
import Link from "next/link";
import KeyGeneratorTab from "@/components/admin/KeyGeneratorTab";

export const dynamic = "force-dynamic";

export default function AdminKeygenPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50/60 to-white p-4">
      <div className="mx-auto max-w-4xl">
        <div className="mb-4 flex items-center justify-between">
          <Link href="/admin" className="rounded-xl border border-purple-200 bg-white px-3 py-1.5 text-xs font-bold text-purple-700 shadow-sm">
            ← Back to Admin
          </Link>
          <span className="text-xs font-extrabold text-purple-700">🔑 Key Generator</span>
        </div>
        <KeyGeneratorTab />
      </div>
    </div>
  );
}
