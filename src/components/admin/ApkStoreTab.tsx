"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Upload,
  Trash2,
  RefreshCw,
  Unplug,
  CheckCircle2,
  FolderOpen,
  AlertTriangle,
  X,
  PlaySquare,
  Download,
  Save,
  Search,
  Eye,
  Pause,
  Play,
  XCircle,
  ExternalLink,
  Bot,
  Send,
  Sparkles,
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

const CHUNK_SIZE = 512 * 1024 * 1024;

export default function ApkStoreTab() {
  const [items, setItems] = useState<ProductItem[]>([]);
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [drive, setDrive] = useState<DriveStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [uploadingId, setUploadingId] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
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
  const [previewProd, setPreviewProd] = useState<ProductItem | null>(null);
  const [tgConnected, setTgConnected] = useState(false);
  const [tgEnabled, setTgEnabled] = useState(false);
  const [tgApiId, setTgApiId] = useState("");
  const [tgApiHash, setTgApiHash] = useState("");
  const [tgPhone, setTgPhone] = useState("");
  const [tgCode, setTgCode] = useState("");
  const [tg2fa, setTg2fa] = useState("");
  const [tgStep, setTgStep] = useState<"idle" | "code">("idle");
  const [tgBusy, setTgBusy] = useState(false);
  const [tgMsg, setTgMsg] = useState("");
  const [tgChannels, setTgChannels] = useState<Record<number, string>>({});
  const [tgLogs, setTgLogs] = useState<Array<{ time: string; msg: string }>>([]);
  const [syncingId, setSyncingId] = useState<number | "all" | null>(null);

  const pausedRef = useRef(false);
  const cancelledRef = useRef(false);
  const activeXhrRef = useRef<XMLHttpRequest | null>(null);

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
      const [pd, fd, gd, tc] = await Promise.all([
        api<{ products: ProductItem[] }>("/api/admin/products"),
        api<{ files: UploadedFile[] }>("/api/admin/uploads").catch(() => ({ files: [] })),
        api<DriveStatus>("/api/admin/gdrive/status").catch(() => ({ connected: false })),
        api<{
          connected: boolean;
          syncEnabled: boolean;
          apiId: string;
          apiHash?: string;
          phone?: string;
          channels: Record<string, string>;
          logs: Array<{ time: string; msg: string }>;
        }>("/api/admin/telegram/config").catch(() => ({
          connected: false,
          syncEnabled: false,
          apiId: "",
          channels: {},
          logs: [],
        })),
      ]);
      const prods = pd.products || [];
      setItems(prods);
      syncLinks(prods);
      setFiles(fd.files || []);
      setDrive(gd);
      setTgConnected(Boolean(tc.connected));
      setTgEnabled(Boolean(tc.syncEnabled));
      if (tc.apiId) setTgApiId(tc.apiId);
      if (tc.apiHash) setTgApiHash(tc.apiHash);
      if (tc.phone) setTgPhone(tc.phone);
      const chMap: Record<number, string> = {};
      for (const [k, v] of Object.entries(tc.channels || {})) chMap[Number(k)] = v;
      setTgChannels(chMap);
      setTgLogs(tc.logs || []);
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

  const waitWhilePaused = async () => {
    while (pausedRef.current && !cancelledRef.current) {
      await new Promise((r) => setTimeout(r, 250));
    }
    if (cancelledRef.current) throw new Error("Upload cancelled");
  };

  const togglePause = () => {
    const next = !pausedRef.current;
    pausedRef.current = next;
    setIsPaused(next);
    if (next && activeXhrRef.current) {
      activeXhrRef.current.abort();
      activeXhrRef.current = null;
    }
  };

  const cancelUpload = () => {
    cancelledRef.current = true;
    pausedRef.current = false;
    setIsPaused(false);
    if (activeXhrRef.current) {
      activeXhrRef.current.abort();
      activeXhrRef.current = null;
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
      activeXhrRef.current = xhr;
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
        setUploadProg({
          id: prod.id,
          pct,
          label: `(${idx + 1}/${totalCount}) ${file.name} · ${fmtMB(ev.loaded)} / ${fmtMB(ev.total)}`,
          eta: pct >= 98 ? "Finishing..." : `~${Math.max(1, remSec)}s left · ${speedStr}`,
        });
      };

      xhr.onload = () => {
        activeXhrRef.current = null;
        let d: { url?: string; error?: string } = {};
        try {
          d = JSON.parse(xhr.responseText || "{}");
        } catch {}
        if (xhr.status >= 200 && xhr.status < 300 && d.url) resolve(d.url);
        else reject(new Error(d.error || `Upload failed: ${file.name}`));
      };
      xhr.onabort = () => {
        activeXhrRef.current = null;
        reject(new Error("Upload cancelled"));
      };
      xhr.onerror = () => {
        activeXhrRef.current = null;
        reject(new Error(`Network error uploading ${file.name}`));
      };
      xhr.send(fd);
    });

  const queryDriveOffset = async (sessionUri: string, totalSize: number): Promise<number | null> => {
    try {
      const r = await fetch(sessionUri, {
        method: "PUT",
        headers: { "Content-Range": `bytes */${totalSize}` },
      });
      if (r.status === 308) {
        const rng = r.headers.get("Range");
        if (rng) {
          const m = rng.match(/bytes=0-(\d+)/);
          if (m) return Number(m[1]) + 1;
        }
        return 0;
      }
      return null;
    } catch {
      return null;
    }
  };

  const uploadSingleChunked = async (
    prod: ProductItem,
    file: File,
    idx: number,
    totalCount: number
  ): Promise<string> => {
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

    const sessionUri = sess.sessionUri as string;
    let offset = 0;
    const totalStart = Date.now();

    while (offset < file.size) {
      await waitWhilePaused();

      const step = file.size <= 25 * 1024 * 1024 && offset === 0 ? file.size : CHUNK_SIZE;
      const end = Math.min(offset + step, file.size);
      const chunk = file.slice(offset, end);

      try {
        const res = await new Promise<{ status: number; body: string; range?: string | null }>((resolve, reject) => {
          const xhr = new XMLHttpRequest();
          activeXhrRef.current = xhr;
          xhr.open("PUT", sessionUri);
          xhr.setRequestHeader("Content-Range", `bytes ${offset}-${end - 1}/${file.size}`);

          xhr.upload.onprogress = (ev) => {
            if (!ev.lengthComputable) return;
            const totalLoaded = Math.min(file.size, offset + ev.loaded);
            const pct = Math.min(99, Math.round((totalLoaded / file.size) * 100));
            const elapsedSec = Math.max(0.2, (Date.now() - totalStart) / 1000);
            const bps = totalLoaded / elapsedSec;
            const speedStr =
              bps >= 1024 * 1024
                ? `${(bps / (1024 * 1024)).toFixed(1)} MB/s`
                : `${Math.max(1, Math.round(bps / 1024))} KB/s`;
            const remSec = bps > 0 ? Math.ceil((file.size - totalLoaded) / bps) : 0;
            const eta =
              pct >= 99
                ? "Finalizing in Drive..."
                : remSec > 60
                  ? `~${Math.ceil(remSec / 60)}m left · ⚡ ${speedStr}`
                  : `~${Math.max(1, remSec)}s left · ⚡ ${speedStr}`;
            setUploadProg({
              id: prod.id,
              pct,
              label: `(${idx + 1}/${totalCount}) ${file.name} · ${fmtMB(totalLoaded)} / ${fmtMB(file.size)}`,
              eta,
            });
          };

          xhr.onload = () => {
            activeXhrRef.current = null;
            resolve({ status: xhr.status, body: xhr.responseText || "", range: xhr.getResponseHeader("Range") });
          };
          xhr.onabort = () => {
            activeXhrRef.current = null;
            reject(new Error("ABORTED"));
          };
          xhr.onerror = () => {
            activeXhrRef.current = null;
            reject(new Error("NET_ERR"));
          };
          xhr.send(chunk);
        });

        if (res.status === 200 || res.status === 201) {
          const d = JSON.parse(res.body || "{}");
          if (d.id) {
            return `/api/gdrive/download/${d.id}?name=${encodeURIComponent(file.name)}`;
          }
          throw new Error("Upload completed without file ID");
        } else if (res.status === 308) {
          if (res.range) {
            const m = res.range.match(/bytes=0-(\d+)/);
            offset = m ? Number(m[1]) + 1 : end;
          } else {
            offset = end;
          }
        } else {
          if (offset === 0) return await uploadViaServer(prod, file, idx, totalCount);
          throw new Error(`Drive returned HTTP ${res.status}`);
        }
      } catch (err) {
        if (cancelledRef.current) throw new Error("Upload cancelled");
        if (pausedRef.current) {
          await waitWhilePaused();
          const srvOffset = await queryDriveOffset(sessionUri, file.size);
          if (srvOffset !== null) offset = srvOffset;
          continue;
        }
        if (err instanceof Error && (err.message === "NET_ERR" || err.message === "ABORTED")) {
          if (offset === 0 && navigator.onLine) {
            const check = await queryDriveOffset(sessionUri, file.size);
            if (check === null) return await uploadViaServer(prod, file, idx, totalCount);
          }
          setUploadProg((prev) =>
            prev ? { ...prev, eta: "Reconnecting & auto-resuming..." } : prev
          );
          await new Promise((r) => setTimeout(r, 1500));
          const srvOffset = await queryDriveOffset(sessionUri, file.size);
          if (srvOffset !== null) offset = srvOffset;
          continue;
        }
        throw err;
      }
    }
    throw new Error("Upload did not finish");
  };

  const uploadToDrive = async (prod: ProductItem, fileList: FileList) => {
    const selected = Array.from(fileList);
    if (selected.length === 0) return;

    pausedRef.current = false;
    cancelledRef.current = false;
    setIsPaused(false);
    setUploadingId(prod.id);
    setMsgs((m) => ({
      ...m,
      [prod.id]: `⚡ Direct Drive upload (${selected.length} file${selected.length > 1 ? "s" : ""})...`,
    }));

    let wakeLock: { release?: () => Promise<void> } | null = null;
    try {
      if ("wakeLock" in navigator) {
        wakeLock = await (navigator as unknown as { wakeLock: { request: (t: string) => Promise<{ release: () => Promise<void> }> } }).wakeLock.request("screen").catch(() => null);
      }

      const uploadedUrls: string[] = [];
      for (let i = 0; i < selected.length; i++) {
        if (cancelledRef.current) throw new Error("Upload cancelled");
        const url = await uploadSingleChunked(prod, selected[i], i, selected.length);
        uploadedUrls.push(url);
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
      setMsgs((m) => ({
        ...m,
        [prod.id]: e instanceof Error ? e.message : "Upload failed",
      }));
    } finally {
      try {
        await wakeLock?.release?.();
      } catch {}
      setUploadingId(null);
      setIsPaused(false);
      pausedRef.current = false;
      setTimeout(() => setUploadProg(null), 1500);
    }
  };

  const saveTgCreds = async (showSaved = false) => {
    await api("/api/admin/telegram/config", {
      method: "POST",
      body: { apiId: tgApiId, apiHash: tgApiHash, phone: tgPhone },
    }).catch(() => null);
    if (showSaved) setTgMsg("API & Phone saved ✔");
  };

  const sendTgCode = async () => {
    await api("/api/admin/telegram/config", {
      method: "POST",
      body: { apiId: tgApiId, apiHash: tgApiHash, phone: tgPhone },
    }).catch(() => null);
    setTgBusy(true);
    setTgMsg("");
    try {
      const r = await api<{ ok: boolean }>("/api/admin/telegram/auth", {
        method: "POST",
        body: { action: "send_code", apiId: tgApiId, apiHash: tgApiHash, phone: tgPhone },
      });
      if (r.ok) {
        setTgStep("code");
        setTgMsg("OTP sent to your Telegram app!");
      }
    } catch (e) {
      setTgMsg(e instanceof Error ? e.message : "Failed to send OTP");
    } finally {
      setTgBusy(false);
    }
  };

  const verifyTgCode = async () => {
    setTgBusy(true);
    setTgMsg("");
    try {
      const r = await api<{ ok: boolean; connected: boolean }>("/api/admin/telegram/auth", {
        method: "POST",
        body: { action: "verify", apiId: tgApiId, apiHash: tgApiHash, code: tgCode, password: tg2fa },
      });
      if (r.connected) {
        setTgConnected(true);
        setTgEnabled(true);
        setTgStep("idle");
        setTgMsg("Telegram Auto-Sync Connected ✔");
      }
    } catch (e) {
      setTgMsg(e instanceof Error ? e.message : "Verification failed");
    } finally {
      setTgBusy(false);
    }
  };

  const toggleTgSync = async () => {
    const next = !tgEnabled;
    await api("/api/admin/telegram/config", { method: "POST", body: { syncEnabled: next } });
    setTgEnabled(next);
  };

  const disconnectTg = async () => {
    if (!confirm("Disconnect Telegram Auto-Sync?")) return;
    await api("/api/admin/telegram/config", { method: "DELETE" });
    setTgConnected(false);
    setTgEnabled(false);
  };

  const runTgSync = async (prod?: ProductItem) => {
    setSyncingId(prod ? prod.id : "all");
    if (prod) setMsgs((m) => ({ ...m, [prod.id]: "Syncing Telegram & AI status..." }));
    try {
      const r = await api<{ ok: boolean; message?: string; results?: string[] }>(
        "/api/admin/telegram/sync",
        { method: "POST", body: prod ? { productId: prod.id } : {} }
      );
      const summary = r.results?.length ? r.results.join(" · ") : r.message || "Checked — no new updates";
      if (prod) setMsgs((m) => ({ ...m, [prod.id]: summary }));
      else setTgMsg(summary);
      await load();
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Sync failed";
      if (prod) setMsgs((m) => ({ ...m, [prod.id]: msg }));
      else setTgMsg(msg);
    } finally {
      setSyncingId(null);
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
      await api("/api/admin/telegram/config", {
        method: "POST",
        body: { productId: prod.id, channel: (tgChannels[prod.id] || "").trim() },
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

  const previewFiles = previewProd
    ? files.filter(
        (f) => f.folderName && f.folderName.toLowerCase() === previewProd.name.trim().toLowerCase()
      )
    : [];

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

      {previewProd && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setPreviewProd(null)}
        >
          <div
            className="modal-pop relative w-full max-w-md rounded-3xl border border-line bg-white p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-line pb-3">
              <div className="flex min-w-0 items-center gap-2.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewProd.image}
                  alt={previewProd.name}
                  className="h-10 w-10 shrink-0 rounded-xl border border-line object-cover"
                />
                <div className="min-w-0">
                  <h4 className="truncate text-sm font-extrabold text-ink">{previewProd.name}</h4>
                  <p className="text-[11px] font-bold uppercase text-muted">
                    📁 {previewFiles.length} APK{previewFiles.length === 1 ? "" : "s"} in Drive Folder
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPreviewProd(null)}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-lav-soft text-muted hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div className="rounded-2xl border border-line bg-lav-soft/60 p-3">
                <p className="mb-1 flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-rose-600">
                  <PlaySquare className="h-3.5 w-3.5" /> Setup Video
                </p>
                {previewProd.setupVideoUrl?.trim() ? (
                  <a
                    href={previewProd.setupVideoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-2 text-xs font-bold text-ink hover:text-magenta"
                  >
                    <span className="truncate">{previewProd.setupVideoUrl}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-magenta" />
                  </a>
                ) : (
                  <p className="text-xs font-medium text-muted">No setup video URL added yet.</p>
                )}
              </div>

              <div>
                <p className="mb-1.5 text-[10px] font-extrabold uppercase tracking-wider text-purple-600">
                  Uploaded APKs ({previewFiles.length})
                </p>
                {previewFiles.length > 0 ? (
                  <div className="max-h-60 space-y-2 overflow-y-auto pr-0.5">
                    {previewFiles.map((f) => (
                      <div
                        key={f.id || f.name}
                        className="flex items-center justify-between gap-2 rounded-xl border border-line bg-lav-soft/45 px-3 py-2 text-xs"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-extrabold text-ink">{f.name}</p>
                          <p className="text-[10px] font-semibold text-muted">
                            {fmtMB(f.size)} · <span className="text-emerald-600">Google Drive</span>
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <a
                            href={f.url}
                            download={f.name}
                            className="rounded-lg border border-emerald-200 bg-emerald-50 p-1.5 text-emerald-700 hover:bg-emerald-100"
                            title="Download"
                          >
                            <Download className="h-3.5 w-3.5" />
                          </a>
                          <button
                            type="button"
                            onClick={() => void deleteFile(f)}
                            className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-600 hover:bg-rose-100"
                            title="Delete"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : previewProd.apkFileUrl?.trim() ? (
                  <div className="rounded-xl border border-line bg-lav-soft/45 px-3 py-2 text-xs">
                    <p className="truncate font-bold text-ink">{previewProd.apkFileUrl}</p>
                    <p className="text-[10px] text-muted">Custom APK Link</p>
                  </div>
                ) : (
                  <p className="rounded-xl border border-dashed border-line py-4 text-center text-xs font-medium text-muted">
                    No APKs uploaded for this product yet.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={cardCls}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-line bg-lav-soft shadow-xs">
              <DriveLogo />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-extrabold tracking-tight text-ink">Google Drive Vault</h3>
                {drive?.connected ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-700 ring-1 ring-emerald-200">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" /> CONNECTED
                  </span>
                ) : (
                  <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-700 ring-1 ring-amber-200">
                    NOT CONNECTED
                  </span>
                )}
              </div>
              <p className="mt-0.5 truncate text-xs font-medium text-muted">
                {drive?.connected
                  ? `${drive.email || "Google Drive"} · Per-Product Folders`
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
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-lav-soft px-3.5 py-1.5 text-xs font-bold text-ink transition hover:border-magenta"
                >
                  <RefreshCw className="h-3.5 w-3.5" /> Refresh
                </button>
                <button
                  type="button"
                  onClick={() => setAskDisconnect(true)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-bold text-rose-600 transition hover:bg-rose-100"
                >
                  <Unplug className="h-3.5 w-3.5" /> Disconnect
                </button>
              </>
            ) : (
              <a
                href="/api/admin/gdrive/auth"
                className="btn-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold shadow-sm"
              >
                Connect Google Drive
              </a>
            )}
          </div>
        </div>

        {drive?.connected && (drive.limit ?? 0) > 0 && (
          <div className="mt-4 rounded-2xl border border-line bg-lav-soft/60 p-3.5">
            <div className="mb-2.5 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border border-line/80 bg-white px-2 py-2">
                <p className="text-[9px] font-bold uppercase tracking-wider text-muted">Used</p>
                <p className="text-xs font-extrabold text-sky-600">{fmtGB(drive.usage)}</p>
              </div>
              <div className="rounded-xl border border-line/80 bg-white px-2 py-2">
                <p className="text-[9px] font-bold uppercase tracking-wider text-muted">Free</p>
                <p className="text-xs font-extrabold text-emerald-600">{fmtGB(drive.free)}</p>
              </div>
              <div className="rounded-xl border border-line/80 bg-white px-2 py-2">
                <p className="text-[9px] font-bold uppercase tracking-wider text-muted">Total</p>
                <p className="text-xs font-extrabold text-ink">{fmtGB(drive.limit)}</p>
              </div>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-white p-0.5 ring-1 ring-line">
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
            <div className="mt-1.5 flex items-center justify-between text-[11px] font-bold text-muted">
              <span>SK MODZ Drive (G:)</span>
              <span className={isLow ? "text-rose-600" : "text-emerald-600"}>{pct}% used</span>
            </div>
          </div>
        )}
      </div>

      {/* Telegram Auto-Sync & Gemini AI Maintenance Card */}
      <div className={cardCls}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-line bg-lav-soft text-sky-600">
              <Bot className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-extrabold text-ink">Telegram Auto-Sync &amp; AI Status</h3>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                    tgConnected ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                  }`}
                >
                  {tgConnected ? "CONNECTED" : "NOT CONNECTED"}
                </span>
              </div>
              <p className="mt-0.5 flex items-center gap-1 text-[11px] font-medium text-muted">
                <Sparkles className="h-3 w-3 text-magenta" /> Auto-uploads channel APKs &amp; AI detects Maintenance/Online
              </p>
            </div>
          </div>

          {tgConnected && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void toggleTgSync()}
                className={`rounded-full px-3 py-1.5 text-xs font-extrabold transition ${
                  tgEnabled
                    ? "bg-emerald-100 text-emerald-700"
                    : "border border-line bg-lav-soft text-muted"
                }`}
              >
                Auto-Sync: {tgEnabled ? "ON" : "OFF"}
              </button>
              <button
                type="button"
                disabled={syncingId === "all"}
                onClick={() => void runTgSync()}
                className="btn-gradient inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-extrabold"
              >
                <RefreshCw className={`h-3 w-3 ${syncingId === "all" ? "animate-spin" : ""}`} />
                {syncingId === "all" ? "Syncing..." : "Sync All Now"}
              </button>
              <button
                type="button"
                onClick={() => void disconnectTg()}
                className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-600"
              >
                Disconnect
              </button>
            </div>
          )}
        </div>

        {!tgConnected && (
          <div className="mt-3.5 space-y-2.5 rounded-2xl border border-line bg-lav-soft/55 p-3.5">
            <p className="text-[11px] font-bold text-muted">
              my.telegram.org থেকে API ID ও API Hash দিয়ে ১ বার লগইন করুন:
            </p>
            <div className="grid gap-2 sm:grid-cols-3">
              <input
                type="text"
                placeholder="API ID (e.g. 12345678)"
                value={tgApiId}
                onChange={(e) => setTgApiId(e.target.value)} onBlur={() => void saveTgCreds(false)}
                className="rounded-xl border border-line bg-white px-3 py-2 text-xs font-medium text-ink outline-none focus:border-magenta"
              />
              <input
                type="password"
                placeholder="API Hash"
                value={tgApiHash}
                onChange={(e) => setTgApiHash(e.target.value)} onBlur={() => void saveTgCreds(false)}
                className="rounded-xl border border-line bg-white px-3 py-2 text-xs font-medium text-ink outline-none focus:border-magenta"
              />
              <input
                type="text"
                placeholder="Phone (+8801...)"
                value={tgPhone}
                onChange={(e) => setTgPhone(e.target.value)} onBlur={() => void saveTgCreds(false)}
                className="rounded-xl border border-line bg-white px-3 py-2 text-xs font-medium text-ink outline-none focus:border-magenta"
              />
            </div>
            {tgStep === "code" && (
              <div className="grid gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Telegram OTP Code"
                  value={tgCode}
                  onChange={(e) => setTgCode(e.target.value)}
                  className="rounded-xl border border-line bg-white px-3 py-2 text-xs font-medium text-ink outline-none focus:border-magenta"
                />
                <input
                  type="password"
                  placeholder="2FA Password (if enabled)"
                  value={tg2fa}
                  onChange={(e) => setTg2fa(e.target.value)}
                  className="rounded-xl border border-line bg-white px-3 py-2 text-xs font-medium text-ink outline-none focus:border-magenta"
                />
              </div>
            )}
            <div className="flex flex-wrap items-center gap-2">
              {tgStep === "idle" ? (
                <button
                  type="button"
                  disabled={tgBusy}
                  onClick={() => void sendTgCode()}
                  className="btn-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold"
                >
                  <Send className="h-3.5 w-3.5" /> {tgBusy ? "Sending..." : "Send OTP"}
                </button>
              ) : (
                <button
                  type="button"
                  disabled={tgBusy}
                  onClick={() => void verifyTgCode()}
                  className="btn-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold"
                >
                  {tgBusy ? "Verifying..." : "Verify & Connect"}
                </button>
              )}
              <button type="button" onClick={() => void saveTgCreds(true)} className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-3.5 py-2 text-xs font-extrabold text-ink hover:border-magenta"><Save className="h-3.5 w-3.5" /> Save API</button>
            </div>
          </div>
        )}

        {tgMsg && <p className="mt-2 text-xs font-bold text-magenta">{tgMsg}</p>}
        {tgLogs.length > 0 && (
          <div className="mt-3 max-h-28 space-y-1 overflow-y-auto rounded-xl border border-line bg-lav-soft/45 p-2.5 text-[11px]">
            {tgLogs.slice(0, 6).map((l, i) => (
              <p key={i} className="truncate font-semibold text-ink">
                • {l.msg}
              </p>
            ))}
          </div>
        )}
      </div>

      <div className={cardCls}>
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="flex items-center gap-2 text-sm font-extrabold text-ink">
              <span className="grid h-7 w-7 place-items-center rounded-xl bg-lav text-magenta">
                <FolderOpen className="h-4 w-4" />
              </span>
              APK Store &amp; Setup ({items.length})
            </h4>
            {files.length > 0 && (
              <button
                type="button"
                disabled={deletingAll}
                onClick={() => void deleteAllFiles()}
                className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-1 text-[11px] font-extrabold text-rose-600 transition hover:bg-rose-100 disabled:opacity-50"
              >
                <Trash2 className="h-3 w-3" />
                {deletingAll ? "Deleting..." : `Delete All (${files.length})`}
              </button>
            )}
          </div>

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
                  <div className="flex items-center justify-between gap-2.5">
                    <div className="flex min-w-0 flex-1 items-center gap-3">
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

                    <button
                      type="button"
                      onClick={() => setPreviewProd(prod)}
                      title="View uploaded APKs & Setup Video"
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-line bg-white text-magenta shadow-xs transition hover:scale-105 hover:border-magenta hover:bg-lav-soft active:scale-95"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </div>

                  {uploadProg && uploadProg.id === prod.id && (
                    <div className="space-y-2 rounded-2xl border border-magenta/30 bg-lav-soft/80 p-3">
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
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-[10px] font-bold text-muted">
                          {isPaused ? "⏸ Paused — tap Resume to continue" : uploadProg.eta}
                        </p>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={togglePause}
                            className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-2.5 py-1 text-[10px] font-extrabold text-ink shadow-xs hover:border-magenta"
                          >
                            {isPaused ? (
                              <>
                                <Play className="h-3 w-3 text-emerald-600" /> Resume
                              </>
                            ) : (
                              <>
                                <Pause className="h-3 w-3 text-amber-600" /> Pause
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={cancelUpload}
                            className="inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-2.5 py-1 text-[10px] font-extrabold text-rose-600 hover:bg-rose-100"
                          >
                            <XCircle className="h-3 w-3" /> Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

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

                  <div>
                    <label className="mb-1 flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-sky-600">
                      <Send className="h-3 w-3" /> Official Telegram Channel (Auto APK &amp; AI Status)
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="https://t.me/channel_name"
                        value={tgChannels[prod.id] || ""}
                        onChange={(e) =>
                          setTgChannels((prev) => ({ ...prev, [prod.id]: e.target.value }))
                        }
                        className="min-w-0 flex-1 rounded-xl border border-line bg-white px-3 py-2 text-xs font-medium text-ink outline-none focus:border-magenta"
                      />
                      <button
                        type="button"
                        disabled={syncingId === prod.id || !(tgChannels[prod.id] || "").trim()}
                        onClick={() => void runTgSync(prod)}
                        className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-extrabold text-sky-700 transition hover:bg-sky-100 disabled:opacity-50"
                      >
                        <RefreshCw className={`h-3.5 w-3.5 ${syncingId === prod.id ? "animate-spin" : ""}`} />
                        Sync
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-0.5">
                    <label className="btn-gradient inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-extrabold shadow-sm">
                      <Upload className="h-3.5 w-3.5" />
                      {uploadingId === prod.id ? "Uploading..." : "Upload APK(s)"}
                      <input
                        type="file"
                        multiple
                        accept=".apk,.zip,.rar,.7z,.exe,.ipa,.obb,.apks"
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
