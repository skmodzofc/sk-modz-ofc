// @ts-nocheck
"use client";

export default function ZeroxPanelTab() {
  return (
    <div className="space-y-4 text-slate-800">
      <div className="rounded-2xl border border-purple-200/80 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">ZEROX Firebase Admin Panel</h2>
            <p className="mt-1 text-xs text-slate-500">
              Open the full Firebase Auth & Realtime Database admin panel in a dedicated tab.
            </p>
          </div>
          <a
            href="/api/zerox-admin"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-2.5 text-xs font-extrabold text-white shadow-md shadow-purple-500/25 transition hover:opacity-95"
          >
            Open Firebase Panel
          </a>
        </div>
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
          <strong>Security note:</strong> The hardcoded GitHub token was stripped for safety. Revoke the old token in GitHub Settings and use a server-side API route if you need GitHub Raw uploads.
        </div>
      </div>
    </div>
  );
}
