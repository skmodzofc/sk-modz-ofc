"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Upload,
  Trash2,
  RefreshCw,
  Unplug,
  FileArchive,
  CheckCircle2,
  FolderOpen,
  AlertTriangle,
  X,
  PlaySquare,
  Download,
  Save,
  Search,
} from "lucide-react";
import { api, cardCls } from "./shared";

type ProductItem = {
  id: number;
  name: string;
  category: string;
  image: string;
  apkFileUrl?: string | null;
  setupVideoUrl?: string | null;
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
  const [query, setQuery] = useState("");
  const [uploadingId, setUploadingId] = useState<number | null>(null);
  const [uploadProg, setUploadProg] = useState<{
    id: number;
    pct: number;
    label: string;
    eta: string;
  } | null>(null);
  const [savingId, setSavingId] = useState<number | null>(null);
  const [deletingAll, setDeletingAll] = useState(false);
  const [links, setLinks] = useState<Record<number, { video: string; apk: string }>>({});
  const [msgs, setMsgs] = useState<Record<number, string>>({});
  const [askDisconnect, setAskDisconnect] = useState(false);
  const [disconnecting, setDisconnecting] = useState(false);

  const syncLinks = (prods: ProductItem[]) => {
    setLinks((prev) => {
      const next = { ...prev };
      for (const p of prods) {
        next[p.id] = {
          video: p.setupVideoUrl || "",
          apk: p.apkFileUrl || "",
        };
      }
      return next;
    });
  };

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [pd, fd, gd] = await Promise.all([
        api<{ products: ProductItem[] }>("/api/admin/products"),
        api<{ files: UploadedFile[] }>("/api/admin/uploads").catch(() => ({ files: [] })),
        api<DriveStatus>("/api/admin/gdrive/status").catch(() => ({ connected: false })),
      ]);
      const prods = pd.products || [];
      setItems(prods);
      syncLinks(prods);
      setFiles(fd.files || []);
      setDrive(gd);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    );
  }, [items, query]);

  const refreshFiles = async () => {
    const [fd, gd] = await Promise.all([
      api<{ files: UploadedFile[] }>("/api/admin/uploads").catch(() => ({ files: [] })),
      api<DriveStatus>("/api/admin/gdrive/status").catch(() => ({ connected: false })),
    ]);
    setFiles(fd.files || []);
    setDrive(gd);
  };

  const confirmDisconnect = async () => {
    setDisconnecting(true);
    try {
      await api("/api/admin/gdrive/status", { method: "DELETE" });
      setAskDisconnect(false);
      await refreshFiles();
    } finally {
      setDisconnecting(false);
    }
  };

  const uploadViaServer = (
    prod: ProductItem,
    file: File,
    idx: number,
    totalCount: number
  ) =>
    new Promise<string>((resolve, reject) => {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("target", "gdrive");
      fd.append("productName", prod.name);

      const xhr = new XMLHttpRequest();
      const startedAt = Date.now();
      xhr.open("POST", "/api/admin/upload");

      xhr.upload.onprogress = (ev) => {
        if (!ev.lengthComputable) return;
        const pct = Math.min(99, Math.round((ev.loaded / ev.total) * 100));
        const elapsedSec = Math.max(0.2, (Date.now() - startedAt) / 1000);
        const bps = ev.loaded / elapsedSec;
        const speedStr =
          bps >= 1024 * 1024
            ? `${(bps / (1024 * 1024)).toFixed(1)} MB/s`
            : `${Math.max(1, Math.round(bps / 1024))} KB/s`;
        const remSec = bps > 0 ? Math.ceil((ev.total - ev.loaded) / bps) : 0;
        const eta =
          pct >= 98
            ? "Finishing..."
            : remSec > 60
              ? `~${Math.ceil(remSec / 60)}m left · ${speedStr}`
              : `~${Math.max(1, remSec)}s left · ${speedStr}`;
        setUploadProg({
          id: prod.id,
          pct,
          label: `(${idx + 1}/${totalCount}) ${file.name} · ${fmtMB(ev.loaded)} / ${fmtMB(ev.total)}`,
          eta,
        });
      };

      xhr.onload = () => {
        let d: { url?: string; error?: string } = {};
        try {
          d = JSON.parse(xhr.responseText || "{}");
        } catch {}
        if (xhr.status >= 200 && xhr.status < 300 && d.url) resolve(d.url);
        else reject(new Error(d.error || `Upload failed: ${file.name}`));
      };
      xhr.onerror = () => reject(new Error(`Network error uploading ${file.name}`));
      xhr.send(fd);
    });

  const uploadSingleWithProgress = async (
    prod: ProductItem,
    file: File,
    idx: number,
    totalCount: number
  ): Promise<string> => {
    try {
      const mimeType = file.name.toLowerCase().endsWith(".apk")
        ? "application/vnd.android.package-archive"
        : file.type || "application/octet-stream";

      const sessRes = await fetch("/api/admin/gdrive/upload-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productName: prod.name,
          fileName: file.name,
          mimeType,
          size: file.size,
        }),
      });
      const sess = await sessRes.json().catch(() => ({}));
      if (!sessRes.ok || !sess.sessionUri) {
        return await uploadViaServer(prod, file, idx, totalCount);
      }

      return await new Promise<string>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        const startedAt = Date.now();
        xhr.open("PUT", sess.sessionUri);
        xhr.setRequestHeader("Content-Type", mimeType);

        xhr.upload.onprogress = (ev) => {
          if (!ev.lengthComputable) return;
          const pct = Math.min(99, Math.round((ev.loaded / ev.total) * 100));
          const elapsedSec = Math.max(0.15, (Date.now() - startedAt) / 1000);
          const bps = ev.loaded / elapsedSec;
          const speedStr =
            bps >= 1024 * 1024
              ? `${(bps / (1024 * 1024)).toFixed(1)} MB/s`
              : `${Math.max(1, Math.round(bps / 1024))} KB/s`;
          const remSec = bps > 0 ? Math.ceil((ev.total - ev.loaded) / bps) : 0;
          const eta =
            pct >= 98
              ? "Direct Drive Sync..."
              : remSec > 60
                ? `~${Math.ceil(remSec / 60)}m left · ⚡ ${speedStr}`
                : `~${Math.max(1, remSec)}s left · ⚡ ${speedStr}`;
          setUploadProg({
            id: prod.id,
            pct,
            label: `(${idx + 1}/${totalCount}) ${file.name} · ${fmtMB(ev.loaded)} / ${fmtMB(ev.total)}`,
            eta,
          });
        };

        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            const d = JSON.parse(xhr.responseText || "{}");
            if (d.id) {
              resolve(`/api/gdrive/download/${d.id}?name=${encodeURIComponent(file.name)}`);
              return;
            }
          }
          uploadViaServer(prod, file, idx, totalCount).then(resolve, reject);
        };

        xhr.onerror = () => {
          uploadViaServer(prod, file, idx, totalCount).then(resolve, reject);
        };
        xhr.send(file);
      });
    } catch {
      return await uploadViaServer(prod, file, idx, totalCount);
    }
  };

  const uploadToDrive = async (prod: ProductItem, fileList: FileList) => {
    const selected = Array.from(fileList);
    if (selected.length === 0) return;
    setUploadingId(prod.id);
    setMsgs((m) => ({
      ...m,
      [prod.id]: `⚡ Direct Drive upload (${selected.length} file${selected.length > 1 ? "s" : ""})...`,
    }));

    try {
      const uploadedUrls: string[] = [];
      for (let i = 0; i < selected.length; i += 3) {
        const chunk = selected.slice(i, i + 3);
        const res = await Promise.all(
          chunk.map((f, j) => uploadSingleWithProgress(prod, f, i + j, selected.length))
        );
        uploadedUrls.push(...res);
      }

      setUploadProg({
        id: prod.id,
        pct: 100,
        label: `All ${uploadedUrls.length} file${uploadedUrls.length > 1 ? "s" : ""} uploaded!`,
        eta: "Done ✔",
      });

      const primaryUrl = uploadedUrls[0] || prod.apkFileUrl || "";
      if (primaryUrl) {
        await api(`/api/admin/products/${prod.id}`, {
          method: "PATCH",
          body: { apkFileUrl: primaryUrl },
        });
        setItems((prev) => prev.map((x) => (x.id === prod.id ? { ...x, apkFileUrl: primaryUrl } : x)));
        setLinks((prev) => ({
          ...prev,
          [prod.id]: { video: prev[prod.id]?.video ?? prod.setupVideoUrl ?? "", apk: primaryUrl },
        }));
      }

      setMsgs((m) => ({
        ...m,
        [prod.id]: `⚡ ${uploadedUrls.length} file${uploadedUrls.length > 1 ? "s" : ""} uploaded to Drive!`,
      }));
      await refreshFiles();
    } catch (e) {
      setMsgs((m) => ({ ...m, [prod.id]: e instanceof Error ? e.message : "Upload failed" }));
    } finally {
      setUploadingId(null);
      setTimeout(() => setUploadProg(null), 1500);
    }
  };

  const saveLinks = async (prod: ProductItem) => {
    const cur = links[prod.id] || { video: prod.setupVideoUrl || "", apk: prod.apkFileUrl || "" };
    setSavingId(prod.id);
    setMsgs((m) => ({ ...m, [prod.id]: "Saving links..." }));
    try {
      await api(`/api/admin/products/${prod.id}`, {
        method: "PATCH",
        body: {
          setupVideoUrl: cur.video.trim(),
          apkFileUrl: cur.apk.trim(),
        },
      });
      setItems((prev) =>
        prev.map((x) =>
          x.id === prod.id
            ? { ...x, setupVideoUrl: cur.video.trim(), apkFileUrl: cur.apk.trim() }
            : x
        )
      );
      setMsgs((m) => ({ ...m, [prod.id]: "Links saved ✔" }));
    } catch (e) {
      setMsgs((m) => ({ ...m, [prod.id]: e instanceof Error ? e.message : "Save failed" }));
    } finally {
      setSavingId(null);
    }
  };

  const deleteFile = async (f: UploadedFile) => {
    if (!confirm(`Delete "${f.name}" from storage?`)) return;
    await api("/api/admin/uploads", { method: "DELETE", body: f.id ? { id: f.id } : { name: f.name } });
    setItems((prev) => prev.map((p) => (p.apkFileUrl === f.url ? { ...p, apkFileUrl: "" } : p)));
    await refreshFiles();
  };

  const deleteAllFiles = async () => {
    if (files.length === 0) return;
    if (!confirm(`Delete all ${files.length} uploaded files from Google Drive & server?`)) return;
    setDeletingAll(true);
    try {
      for (let i = 0; i < files.length; i += 5) {
        await Promise.all(
          files.slice(i, i + 5).map((f) =>
            api("/api/admin/uploads", {
              method: "DELETE",
              body: f.id ? { id: f.id } : { name: f.name },
            }).catch(() => null)
          )
        );
      }
      setItems((prev) => prev.map((p) => ({ ...p, apkFileUrl: "" })));
      await refreshFiles();
    } finally {
      setDeletingAll(false);
    }
  };

  const pct =
    drive?.connected && (drive.limit ?? 0) > 0
      ? Math.min(100, Math.round(((drive.usage || 0) / (drive.limit || 1)) * 100))
      : 0;
  const isLow = pct >= 90;

  return (
    <div className="space-y-4">
      {askDisconnect && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4">
          <div className="modal-pop relative w-full max-w-sm rounded-3xl border border-line bg-white p-6 text-center shadow-2xl">
            <button
              type="button"
              onClick={() => setAskDisconnect(false)}
              className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-lav-soft text-muted hover:text-ink"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-rose-100 text-rose-600">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h4 className="mt-3 text-base font-extrabold text-ink">Disconnect Google Drive?</h4>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              Are you sure you want to disconnect <strong>{drive?.email || "Google Drive"}</strong>? Existing APK download links will pause until reconnected.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={disconnecting}
                onClick={() => setAskDisconnect(false)}
                className="rounded-full border border-line bg-lav-soft py-2.5 text-xs font-extrabold text-ink hover:border-magenta"
              >
                No, Keep It
              </button>
              <button
                type="button"
                disabled={disconnecting}
                onClick={() => void confirmDisconnect()}
                className="rounded-full bg-rose-600 py-2.5 text-xs font-extrabold text-white shadow hover:bg-rose-700 disabled:opacity-60"
              >
                {disconnecting ? "Disconnecting..." : "Yes, Disconnect"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Premium Dark-Glass Google Drive Card */}
      <div className="relative overflow-hidden rounded-[26px] border border-white/15 bg-gradient-to-br from-[#0f172a] via-[#131b35] to-[#1e1035] p-5 text-white shadow-xl">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-sky-500/20 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-emerald-500/15 blur-2xl" />

        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white shadow-lg">
              <DriveLogo />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-extrabold tracking-tight text-white">Google Drive Vault</h3>
                {drive?.connected ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-300 ring-1 ring-emerald-400/40">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" /> CONNECTED
                  </span>
                ) : (
                  <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-300 ring-1 ring-amber-400/40">
                    NOT CONNECTED
                  </span>
                )}
              </div>
              <p className="mt-0.5 truncate text-xs text-slate-300">
                {drive?.connected
                  ? `${drive.email || "Google Drive"} · Multi-APK Per-Product Folders`
                  : "Connect Google Drive to store multiple APKs per product."}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {drive?.connected ? (
              <>
                <button
                  type="button"
                  onClick={() => void refreshFiles()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur hover:bg-white/20"
                >
                  <RefreshCw className="h-3.5 w-3.5" /> Refresh
                </button>
                <button
                  type="button"
                  onClick={() => setAskDisconnect(true)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/30 bg-rose-500/20 px-3.5 py-1.5 text-xs font-bold text-rose-200 hover:bg-rose-500/35"
                >
                  <Unplug className="h-3.5 w-3.5" /> Disconnect
                </button>
              </>
            ) : (
              <a
                href="/api/admin/gdrive/auth"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-sky-500 px-4 py-2 text-xs font-extrabold text-slate-950 shadow-lg"
              >
                Connect Google Drive
              </a>
            )}
          </div>
        </div>

        {drive?.connected && (drive.limit ?? 0) > 0 && (
          <div className="relative mt-4 rounded-2xl border border-white/10 bg-black/30 p-3.5 backdrop-blur">
            <div className="mb-2 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl bg-white/5 px-2 py-1.5">
                <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Used</p>
                <p className="text-xs font-extrabold text-sky-300">{fmtGB(drive.usage)}</p>
              </div>
              <div className="rounded-xl bg-white/5 px-2 py-1.5">
                <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Free</p>
                <p className="text-xs font-extrabold text-emerald-300">{fmtGB(drive.free)}</p>
              </div>
              <div className="rounded-xl bg-white/5 px-2 py-1.5">
                <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Total</p>
                <p className="text-xs font-extrabold text-white">{fmtGB(drive.limit)}</p>
              </div>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-white/10 p-0.5">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.max(2, pct)}%`,
                  background: isLow
                    ? "linear-gradient(90deg, #f43f5e, #ef4444)"
                    : "linear-gradient(90deg, #34A853, #4285F4, #FBBC04)",
                }}
              />
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[11px] font-bold text-slate-300">
              <span>SK MODZ Drive (G:)</span>
              <span className={isLow ? "text-rose-400" : "text-emerald-300"}>{pct}% used</span>
            </div>
          </div>
        )}
      </div>

      {/* Uploaded APKs & Files Vault */}
      {files.length > 0 && (
        <div className={cardCls}>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h4 className="flex items-center gap-2 text-sm font-extrabold text-ink">
              <span className="grid h-7 w-7 place-items-center rounded-xl bg-lav text-magenta">
                <FileArchive className="h-4 w-4" />
              </span>
              Uploaded APKs &amp; Files ({files.length})
            </h4>
            <button
              type="button"
              disabled={deletingAll}
              onClick={() => void deleteAllFiles()}
              className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-extrabold text-rose-600 transition hover:bg-rose-100 disabled:opacity-50"
            >
              <Trash2 className="h-3.5 w-3.5" />
              {deletingAll ? "Deleting..." : "Delete All"}
            </button>
          </div>
          <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
            {files.map((f) => (
              <div
                key={f.id || f.name}
                className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-lav-soft/45 px-3.5 py-2.5 transition hover:border-magenta/35"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <p className="truncate text-xs font-extrabold text-ink">{f.name}</p>
                    {f.folderName && (
                      <span className="rounded-full bg-lav px-2 py-0.5 text-[10px] font-bold text-magenta">
                        📁 {f.folderName}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-[11px] font-medium text-muted">
                    {fmtMB(f.size)} · {f.id ? "Google Drive" : "Local Server"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void deleteFile(f)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-rose-500 px-3 py-1.5 text-[11px] font-extrabold text-white shadow-xs transition hover:bg-rose-600"
                >
                  <Trash2 className="h-3 w-3" /> Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* APK Store & Setup Manager */}
      <div className={cardCls}>
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5">
          <h4 className="flex items-center gap-2 text-sm font-extrabold text-ink">
            <span className="grid h-7 w-7 place-items-center rounded-xl bg-lav text-magenta">
              <FolderOpen className="h-4 w-4" />
            </span>
            APK Store &amp; Setup Manager ({items.length})
          </h4>
          <div className="relative w-full sm:w-60">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
            <input
              type="search"
              placeholder="Search product..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-full border border-line bg-lav-soft/60 py-1.5 pl-8 pr-3 text-xs font-semibold text-ink outline-none focus:border-magenta"
            />
          </div>
        </div>

        {loading ? (
          <p className="py-8 text-center text-xs font-semibold text-muted">Loading products...</p>
        ) : (
          <div className="space-y-3.5">
            {filteredItems.map((prod) => {
              const prodFiles = files.filter(
                (f) => f.folderName && f.folderName.toLowerCase() === prod.name.trim().toLowerCase()
              );
              const curLinks = links[prod.id] || {
                video: prod.setupVideoUrl || "",
                apk: prod.apkFileUrl || "",
              };

              return (
                <div
                  key={prod.id}
                  className="space-y-3 rounded-[22px] border border-line bg-gradient-to-b from-white to-lav-soft/50 p-4 shadow-xs transition hover:border-magenta/40"
                >
                  {/* Header Row */}
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="h-12 w-12 shrink-0 rounded-2xl border border-line object-cover shadow-xs"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <p className="truncate text-sm font-extrabold text-ink">{prod.name}</p>
                        {prodFiles.length > 0 && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-700">
                            <CheckCircle2 className="h-3 w-3" />
                            {prodFiles.length} APK{prodFiles.length > 1 ? "s" : ""}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-[11px] font-bold uppercase tracking-wider text-muted">
                        {prod.category}
                      </p>
                      {msgs[prod.id] && (
                        <p className="mt-0.5 text-[11px] font-extrabold text-magenta">{msgs[prod.id]}</p>
                      )}
                    </div>
                  </div>

                  {/* Live Upload Progress Bar */}
                  {uploadProg && uploadProg.id === prod.id && (
                    <div className="space-y-1.5 rounded-2xl border border-magenta/30 bg-lav-soft/70 p-3">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold">
                        <span className="truncate text-ink">{uploadProg.label}</span>
                        <span className="shrink-0 text-magenta">{uploadProg.pct}%</span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-white ring-1 ring-line">
                        <div
                          className="btn-gradient h-full rounded-full transition-all duration-200"
                          style={{ width: `${Math.max(4, uploadProg.pct)}%` }}
                        />
                      </div>
                      <p className="text-right text-[10px] font-bold text-muted">{uploadProg.eta}</p>
                    </div>
                  )}

                  {/* Per-product Drive files (Clean Light Theme) */}
                  {prodFiles.length > 0 && (
                    <div className="space-y-1.5 rounded-2xl border border-line bg-white p-2.5">
                      {prodFiles.map((f) => (
                        <div
                          key={f.id || f.name}
                          className="flex items-center justify-between gap-2 rounded-xl border border-line/80 bg-lav-soft/55 px-3 py-2 text-xs"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-extrabold text-ink">{f.name}</p>
                            <p className="text-[10px] font-semibold text-muted">
                              {fmtMB(f.size)} · <span className="text-emerald-600">Google Drive</span>
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => void deleteFile(f)}
                            className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-600 transition hover:bg-rose-100"
                            title="Delete file"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Setup Video & Custom APK URL */}
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-rose-600">
                        <PlaySquare className="h-3 w-3" /> Set-up Video URL (YouTube)
                      </label>
                      <input
                        type="url"
                        placeholder="https://youtube.com/..."
                        value={curLinks.video}
                        onChange={(e) =>
                          setLinks((prev) => ({
                            ...prev,
                            [prod.id]: { ...curLinks, video: e.target.value },
                          }))
                        }
                        className="w-full rounded-xl border border-line bg-white px-3 py-2 text-xs font-medium text-ink outline-none focus:border-magenta"
                      />
                    </div>
                    <div>
                      <label className="mb-1 flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-purple-600">
                        <Download className="h-3 w-3" /> Updated APK / File URL
                      </label>
                      <input
                        type="text"
                        placeholder="Paste link or upload APK(s) below"
                        value={curLinks.apk}
                        onChange={(e) =>
                          setLinks((prev) => ({
                            ...prev,
                            [prod.id]: { ...curLinks, apk: e.target.value },
                          }))
                        }
                        className="w-full rounded-xl border border-line bg-white px-3 py-2 text-xs font-medium text-ink outline-none focus:border-magenta"
                      />
                    </div>
                  </div>

                  {/* Clean Action Bar (Never clipped on mobile) */}
                  <div className="grid grid-cols-2 gap-2 pt-0.5">
                    <label className="btn-gradient inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-extrabold shadow-sm">
                      <Upload className="h-3.5 w-3.5" />
                      {uploadingId === prod.id ? "Uploading..." : "Upload APK(s)"}
                      <input
                        type="file"
                        multiple
                        accept=".apk,.zip,.rar,.7z,.exe,.ipa,.obb"
                        className="hidden"
                        disabled={uploadingId === prod.id}
                        onChange={(e) => {
                          if (e.target.files && e.target.files.length > 0) {
                            void uploadToDrive(prod, e.target.files);
                          }
                          e.target.value = "";
                        }}
                      />
                    </label>
                    <button
                      type="button"
                      disabled={savingId === prod.id}
                      onClick={() => void saveLinks(prod)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-purple-600 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-purple-700 disabled:opacity-60"
                    >
                      <Save className="h-3.5 w-3.5" />
                      {savingId === prod.id ? "Saving..." : "Save Links"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
