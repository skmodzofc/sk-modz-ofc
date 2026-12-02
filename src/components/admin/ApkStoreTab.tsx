"use client";

import { useCallback, useEffect, useState } from "react";
import { Upload, Trash2, RefreshCw, Unplug, FileArchive, CheckCircle2, FolderOpen } from "lucide-react";
import { api, cardCls } from "./shared";

type ProductItem = {
  id: number;
  name: string;
  category: string;
  image: string;
  apkFileUrl?: string | null;
};

type UploadedFile = {
  id?: string;
  name: string;
  url: string;
  size: number;
  folderName?: string;
};

type DriveStatus = {
  connected: boolean;
  email?: string;
  limit?: number;
  usage?: number;
  free?: number;
  error?: string;
};

function fmtMB(bytes: number) {
  return bytes >= 1024 * 1024
    ? `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function fmtGB(bytes = 0) {
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function DriveLogo() {
  return (
    <svg viewBox="0 0 48 44" className="h-10 w-10 shrink-0" aria-label="Google Drive">
      <polygon points="16,4 32,4 44,25 28,25" fill="#FBBC04" />
      <polygon points="16,4 4,25 12,39 24,18" fill="#34A853" />
      <polygon points="12,39 36,39 44,25 20,25" fill="#4285F4" />
      <polygon points="12,39 20,25 16,32" fill="#1967D2" />
    </svg>
  );
}

export default function ApkStoreTab() {
  const [items, setItems] = useState<ProductItem[]>([]);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [drive, setDrive] = useState<DriveStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploadingId, setUploadingId] = useState<number | null>(null);
  const [msgs, setMsgs] = useState<Record<number, string>>({});

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [pd, fd, gd] = await Promise.all([
        api<{ products: ProductItem[] }>("/api/admin/products"),
        api<{ files: UploadedFile[] }>("/api/admin/uploads").catch(() => ({ files: [] })),
        api<DriveStatus>("/api/admin/gdrive/status").catch(() => ({ connected: false })),
      ]);
      setItems(pd.products || []);
      setFiles(fd.files || []);
      setDrive(gd);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const refreshFiles = async () => {
    const [fd, gd] = await Promise.all([
      api<{ files: UploadedFile[] }>("/api/admin/uploads").catch(() => ({ files: [] })),
      api<DriveStatus>("/api/admin/gdrive/status").catch(() => ({ connected: false })),
    ]);
    setFiles(fd.files || []);
    setDrive(gd);
  };

  const uploadToDrive = async (prod: ProductItem, file: File) => {
    setUploadingId(prod.id);
    setMsgs((m) => ({ ...m, [prod.id]: "Uploading to Google Drive..." }));
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("target", "gdrive");
      fd.append("productName", prod.name);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d.error || "Upload failed");

      await api(`/api/admin/products/${prod.id}`, {
        method: "PATCH",
        body: { apkFileUrl: d.url },
      });
      setItems((prev) => prev.map((x) => (x.id === prod.id ? { ...x, apkFileUrl: d.url } : x)));
      setMsgs((m) => ({ ...m, [prod.id]: "Uploaded & Linked ✔" }));
      await refreshFiles();
    } catch (e) {
      setMsgs((m) => ({ ...m, [prod.id]: e instanceof Error ? e.message : "Upload failed" }));
    } finally {
      setUploadingId(null);
    }
  };

  const deleteFile = async (f: UploadedFile) => {
    if (!confirm(`Delete "${f.name}" from storage?`)) return;
    await api("/api/admin/uploads", { method: "DELETE", body: f.id ? { id: f.id } : { name: f.name } });
    setItems((prev) => prev.map((p) => (p.apkFileUrl === f.url ? { ...p, apkFileUrl: "" } : p)));
    await refreshFiles();
  };

  const pct = drive?.connected && (drive.limit ?? 0) > 0
    ? Math.min(100, Math.round(((drive.usage || 0) / (drive.limit || 1)) * 100))
    : 0;
  const isLow = pct >= 90;

  return (
    <div className="space-y-4">
      {/* Google Drive Logo + Storage Space Bar */}
      <div className={`${cardCls} p-5`}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-60 flex-1 items-center gap-3.5">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-line bg-white shadow-sm">
              <DriveLogo />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-extrabold text-ink">APK Store · Google Drive</h3>
                {drive?.connected ? (
                  <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-700">
                    CONNECTED
                  </span>
                ) : (
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-700">
                    NOT CONNECTED
                  </span>
                )}
              </div>
              <p className="mt-0.5 truncate text-xs text-muted">
                {drive?.connected
                  ? `${drive.email || "Google Drive"} · Auto per-product folders`
                  : "Connect Google Drive to store all APKs/ZIPs & show direct downloads."}
              </p>

              {drive?.connected && (drive.limit ?? 0) > 0 && (
                <div className="mt-2.5">
                  <div className="mb-1 flex items-center justify-between text-[11px] font-bold">
                    <span className="text-ink">{fmtGB(drive.free)} free of {fmtGB(drive.limit)}</span>
                    <span className={isLow ? "text-[#E81123]" : "text-[#0078D4]"}>{pct}% used</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full border border-slate-200 bg-[#E6E6E6]">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${pct}%`, backgroundColor: isLow ? "#E81123" : "#0078D4" }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {drive?.connected ? (
              <>
                <button
                  type="button"
                  onClick={() => void refreshFiles()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-bold text-ink hover:border-magenta"
                >
                  <RefreshCw className="h-3.5 w-3.5" /> Refresh
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    if (!confirm("Disconnect Google Drive?")) return;
                    await api("/api/admin/gdrive/status", { method: "DELETE" });
                    void refreshFiles();
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-600"
                >
                  <Unplug className="h-3.5 w-3.5" /> Disconnect
                </button>
              </>
            ) : (
              <a
                href="/api/admin/gdrive/auth"
                className="btn-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold"
              >
                Connect Google Drive
              </a>
            )}
          </div>
        </div>
      </div>

      {/* All Products APK Upload & File & Setup Sync */}
      <div className={cardCls}>
        <h4 className="mb-3 flex items-center gap-2 text-sm font-extrabold text-ink">
          <FolderOpen className="h-4 w-4 text-magenta" />
          All Products APK / ZIP ({items.length})
        </h4>
        {loading ? (
          <p className="py-6 text-center text-xs text-muted">Loading products...</p>
        ) : (
          <div className="space-y-2.5">
            {items.map((prod) => {
              const isDriveLink = prod.apkFileUrl?.includes("/api/gdrive/download/");
              return (
                <div
                  key={prod.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-lav-soft/50 p-3"
                >
                  <div className="flex min-w-48 flex-1 items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={prod.image} alt={prod.name} className="h-11 w-11 rounded-xl object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-extrabold text-ink">{prod.name}</p>
                      {prod.apkFileUrl ? (
                        <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] font-semibold text-emerald-600">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                          {isDriveLink ? "Google Drive APK Linked" : prod.apkFileUrl}
                        </p>
                      ) : (
                        <p className="mt-0.5 text-[11px] text-muted">No APK uploaded yet</p>
                      )}
                      {msgs[prod.id] && (
                        <p className="mt-0.5 text-[11px] font-bold text-magenta">{msgs[prod.id]}</p>
                      )}
                    </div>
                  </div>

                  <label className="btn-gradient inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold">
                    <Upload className="h-3.5 w-3.5" />
                    {uploadingId === prod.id ? "Uploading..." : "Upload APK"}
                    <input
                      type="file"
                      accept=".apk,.zip,.rar,.7z,.exe,.ipa,.obb"
                      className="hidden"
                      disabled={uploadingId === prod.id}
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) void uploadToDrive(prod, f);
                        e.target.value = "";
                      }}
                    />
                  </label>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Stored Files List */}
      {files.length > 0 && (
        <div className={cardCls}>
          <h4 className="mb-3 flex items-center gap-2 text-sm font-extrabold text-ink">
            <FileArchive className="h-4 w-4 text-magenta" />
            Stored Drive & Server Files ({files.length})
          </h4>
          <div className="space-y-2">
            {files.map((f) => (
              <div key={f.id || f.name} className="flex items-center justify-between gap-3 rounded-xl border border-line px-3 py-2">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-extrabold text-ink">{f.name}</p>
                  <p className="text-[11px] text-muted">
                    {fmtMB(f.size)}{f.folderName ? ` · 📁 ${f.folderName}` : ""} · {f.id ? "Google Drive" : "Local"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void deleteFile(f)}
                  className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
