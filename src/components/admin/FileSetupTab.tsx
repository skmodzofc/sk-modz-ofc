"use client";

import { useCallback, useEffect, useState } from "react";
import { FolderOpen, Upload, Save, PlaySquare, Download, Trash2, FileArchive } from "lucide-react";
import { api, inputCls, labelCls, btnPrimary, cardCls } from "./shared";

type ProductItem = {
  id: number;
  name: string;
  category: string;
  image: string;
  setupVideoUrl?: string | null;
  apkFileUrl?: string | null;
};

type UploadedFile = {
  name: string;
  url: string;
  size: number;
};

function fmtMB(bytes: number) {
  return bytes >= 1024 * 1024
    ? `${(bytes / (1024 * 1024)).toFixed(1)} MB`
    : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export default function FileSetupTab() {
  const [items, setItems] = useState<ProductItem[]>([]);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<number | null>(null);
  const [uploadingId, setUploadingId] = useState<number | null>(null);
  const [msgs, setMsgs] = useState<Record<number, string>>({});

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const [pd, fd] = await Promise.all([
        api<{ products: ProductItem[] }>("/api/admin/products"),
        api<{ files: UploadedFile[] }>("/api/admin/uploads").catch(() => ({ files: [] })),
      ]);
      setItems(pd.products);
      setFiles(fd.files || []);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const refreshFiles = async () => {
    const fd = await api<{ files: UploadedFile[] }>("/api/admin/uploads").catch(() => ({ files: [] }));
    setFiles(fd.files || []);
  };

  const setField = (id: number, patch: Partial<ProductItem>) => {
    setItems((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  };

  const setMsg = (id: number, text: string) => {
    setMsgs((prev) => ({ ...prev, [id]: text }));
  };

  const save = async (item: ProductItem) => {
    setSavingId(item.id);
    setMsg(item.id, "");
    try {
      await api(`/api/admin/products/${item.id}`, {
        method: "PATCH",
        body: {
          setupVideoUrl: item.setupVideoUrl ?? "",
          apkFileUrl: item.apkFileUrl ?? "",
        },
      });
      setMsg(item.id, "Saved ✔");
    } catch (e) {
      setMsg(item.id, e instanceof Error ? e.message : "Save failed");
    } finally {
      setSavingId(null);
    }
  };

  const uploadApk = async (id: number, file: File) => {
    setUploadingId(id);
    setMsg(id, "Uploading...");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d.error || "Upload failed");
      setField(id, { apkFileUrl: d.url });
      await api(`/api/admin/products/${id}`, {
        method: "PATCH",
        body: { apkFileUrl: d.url },
      });
      setMsg(id, "Uploaded & Saved ✔");
      await refreshFiles();
    } catch (e) {
      setMsg(id, e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploadingId(null);
    }
  };

  const deleteFile = async (name: string) => {
    if (!confirm(`Delete "${name}"?`)) return;
    await api("/api/admin/uploads", { method: "DELETE", body: { name } });
    setItems((prev) =>
      prev.map((p) => (p.apkFileUrl === `/uploads/${name}` ? { ...p, apkFileUrl: "" } : p))
    );
    await refreshFiles();
  };

  const deleteAllFiles = async () => {
    if (!confirm("Delete ALL uploaded APKs/files?")) return;
    await api("/api/admin/uploads", { method: "DELETE", body: { all: true } });
    setItems((prev) =>
      prev.map((p) => (p.apkFileUrl?.startsWith("/uploads/") ? { ...p, apkFileUrl: "" } : p))
    );
    await refreshFiles();
  };

  if (loading) return <p className="text-sm text-muted">Loading products...</p>;

  return (
    <div className="space-y-4">
      <div className={cardCls}>
        <h3 className="flex items-center gap-2 font-extrabold">
          <FolderOpen className="h-5 w-5 text-magenta" />
          File &amp; Setup Manager
        </h3>
        <p className="mt-1 text-xs text-muted">
          Set each product&apos;s YouTube Setup Video link and either paste a custom download link or upload an APK/ZIP directly (up to 100 MB) for instant customer download.
        </p>
      </div>

      <div className={cardCls}>
        <div className="flex items-center justify-between gap-2">
          <h4 className="flex items-center gap-2 text-sm font-extrabold">
            <FileArchive className="h-4 w-4 text-magenta" />
            Uploaded APKs &amp; Files ({files.length})
          </h4>
          {files.length > 0 && (
            <button
              type="button"
              onClick={() => void deleteAllFiles()}
              className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-600 hover:bg-rose-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete All
            </button>
          )}
        </div>
        {files.length === 0 ? (
          <p className="mt-2 text-xs text-muted">No APKs or files uploaded yet.</p>
        ) : (
          <div className="mt-3 space-y-2">
            {files.map((f) => (
              <div
                key={f.name}
                className="flex items-center justify-between gap-2 rounded-xl border border-line bg-lav-soft/60 px-3 py-2 text-xs"
              >
                <div className="min-w-0">
                  <p className="truncate font-bold">{f.name}</p>
                  <p className="text-[11px] text-muted">
                    {fmtMB(f.size)} · {f.url}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void deleteFile(f.name)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-rose-500 px-3 py-1 text-[11px] font-bold text-white hover:bg-rose-600"
                >
                  <Trash2 className="h-3 w-3" />
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {items.map((item) => (
        <div key={item.id} className={cardCls}>
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.image} alt="" className="h-11 w-11 rounded-xl object-cover" />
            <div>
              <p className="font-extrabold uppercase">{item.name}</p>
              <p className="text-xs text-muted">{item.category.toUpperCase()}</p>
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className={`${labelCls} flex items-center gap-1.5`}>
                <PlaySquare className="h-3.5 w-3.5 text-red-500" />
                SET-UP VIDEO URL (YOUTUBE)
              </label>
              <input
                className={inputCls}
                value={item.setupVideoUrl ?? ""}
                onChange={(e) => setField(item.id, { setupVideoUrl: e.target.value })}
                placeholder="https://youtube.com/..."
              />
            </div>

            <div>
              <label className={`${labelCls} flex items-center gap-1.5`}>
                <Download className="h-3.5 w-3.5 text-purple-600" />
                UPDATED APK / FILE URL
              </label>
              <input
                className={inputCls}
                value={item.apkFileUrl ?? ""}
                onChange={(e) => setField(item.id, { apkFileUrl: e.target.value })}
                placeholder="Paste link or upload APK/ZIP below"
              />
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-xs font-bold hover:border-magenta hover:text-magenta">
                  <Upload className="h-3.5 w-3.5" />
                  {uploadingId === item.id ? "Uploading..." : "Upload APK / File"}
                  <input
                    type="file"
                    accept=".apk,.zip,.rar,.7z,.exe,.ipa,.obb"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) void uploadApk(item.id, f);
                      e.target.value = "";
                    }}
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={() => void save(item)}
              disabled={savingId === item.id}
              className={`${btnPrimary} inline-flex items-center gap-1.5 px-5 py-2 text-xs`}
            >
              <Save className="h-3.5 w-3.5" />
              {savingId === item.id ? "Saving..." : "Save Links"}
            </button>
            {msgs[item.id] && (
              <span className="text-xs font-semibold text-emerald-600">{msgs[item.id]}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
