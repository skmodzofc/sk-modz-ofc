"use client";

import { useEffect, useState } from "react";
import { X, Download, Loader2, FolderOpen, PlaySquare, FileArchive } from "lucide-react";

type DriveFile = {
  id: string;
  name: string;
  url: string;
  size: number;
  mtime?: number;
};

const TWO_DAYS_MS = 48 * 60 * 60 * 1000;

function detectFileType(name: string): "VIDEO" | "ZIP" | "APK" {
  const low = name.toLowerCase();
  if (/\.(mp4|mkv|mov|webm|avi)$/.test(low)) return "VIDEO";
  if (/\.(zip|rar|7z)$/.test(low)) return "ZIP";
  return "APK";
}

export function SetupDownloadsModal({
  productName,
  setupVideoUrl,
  apkFileUrl,
  onClose,
}: {
  productName: string;
  setupVideoUrl?: string | null;
  apkFileUrl?: string | null;
  onClose: () => void;
}) {
  const [driveFiles, setDriveFiles] = useState<DriveFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [downloadingAll, setDownloadingAll] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`/api/gdrive/product-files?name=${encodeURIComponent(productName)}`)
      .then((r) => r.json())
      .then((d) => {
        if (active) setDriveFiles(Array.isArray(d.files) ? d.files : []);
      })
      .catch(() => {
        if (active) setDriveFiles([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [productName]);

  const driveVideo = driveFiles.find((f) => detectFileType(f.name) === "VIDEO");
  const hasCustomVideo = Boolean(setupVideoUrl?.trim());
  const videoHref = hasCustomVideo
    ? setupVideoUrl!.trim()
    : driveVideo
      ? driveVideo.url
      : "";

  const downloadAll = () => {
    if (driveFiles.length === 0) return;
    setDownloadingAll(true);
    // Trigger hidden iframes synchronously inside click gesture so Android Chrome allows all downloads
    driveFiles.forEach((f, idx) => {
      if (idx === 0) {
        const a = document.createElement("a");
        a.href = f.url;
        a.download = f.name;
        a.style.display = "none";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } else {
        const iframe = document.createElement("iframe");
        iframe.style.display = "none";
        iframe.src = f.url;
        document.body.appendChild(iframe);
        setTimeout(() => {
          try {
            document.body.removeChild(iframe);
          } catch {}
        }, 60000);
      }
    });
    setTimeout(() => setDownloadingAll(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="modal-pop w-full max-w-sm rounded-[20px] border border-sky-400/25 bg-[#0d1829] p-5 text-white shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-extrabold uppercase tracking-wider text-sky-400">
              DOWNLOADS &amp; PUSHED LINKS
            </h3>
            <p className="mt-0.5 truncate text-[11px] font-bold uppercase tracking-wide text-slate-400">
              {productName}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-rose-500/35 bg-rose-500/15 text-rose-400 transition hover:bg-rose-500/30"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-2.5">
          {videoHref && (
            <a
              href={videoHref}
              download={!hasCustomVideo && driveVideo ? driveVideo.name : undefined}
              target={hasCustomVideo ? "_blank" : undefined}
              rel={hasCustomVideo ? "noreferrer" : undefined}
              className="group flex items-center justify-between gap-3 rounded-xl border border-sky-400/20 bg-[#132238] px-4 py-3 transition-all duration-200 hover:border-sky-400/50 hover:bg-[#172a45] active:scale-[0.99]"
            >
              <span className="flex min-w-0 items-center gap-2 truncate text-xs font-extrabold uppercase tracking-wide text-sky-300">
                <PlaySquare className="h-4 w-4 shrink-0 text-rose-400" />
                <span className="truncate">{productName} SETUP VIDEO</span>
              </span>
              <span className="shrink-0 rounded-md border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">
                {setupVideoUrl?.includes("youtu") ? "YOUTUBE" : driveVideo ? "DOWNLOAD" : "LINK"}
              </span>
            </a>
          )}

          {loading ? (
            <div className="flex items-center justify-center gap-2 rounded-xl border border-sky-400/20 bg-[#132238] px-4 py-3 text-xs font-bold text-sky-300">
              <Loader2 className="h-4 w-4 animate-spin text-emerald-400" />
              <span>LOADING DRIVE FILES...</span>
            </div>
          ) : driveFiles.length > 0 ? (
            <div className="space-y-2.5">
              {driveFiles.length > 1 && (
                <button
                  type="button"
                  disabled={downloadingAll}
                  onClick={downloadAll}
                  className="group flex w-full items-center justify-between gap-3 rounded-xl border border-emerald-400/45 bg-emerald-500/15 px-4 py-3 text-left shadow-[0_0_20px_rgba(16,185,129,0.18)] transition-all duration-200 hover:border-emerald-400/80 hover:bg-emerald-500/25 active:scale-[0.99] disabled:opacity-70"
                >
                  <span className="flex min-w-0 items-center gap-2 truncate text-xs font-extrabold uppercase tracking-wide text-emerald-300">
                    <Download className="h-4 w-4 shrink-0 animate-bounce text-emerald-400" />
                    <span className="truncate">
                      {downloadingAll
                        ? `STARTING ${driveFiles.length} DOWNLOADS...`
                        : `ALL FILES DOWNLOAD (${driveFiles.length})`}
                    </span>
                  </span>
                  <span className="shrink-0 rounded-md border border-emerald-400/50 bg-emerald-400/20 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">
                    SUPER FAST
                  </span>
                </button>
              )}

              <div className="max-h-64 space-y-2.5 overflow-y-auto pr-0.5">
                {driveFiles.map((f, idx) => {
                  const isNew =
                    typeof f.mtime === "number" && Date.now() - f.mtime <= TWO_DAYS_MS;
                  const fType = detectFileType(f.name);
                  return (
                    <a
                      key={f.id}
                      href={f.url}
                      download={f.name}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-sky-400/20 bg-[#132238] px-4 py-3 transition-all duration-200 hover:border-emerald-400/50 hover:bg-[#172a45] active:scale-[0.99]"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <p className="truncate text-xs font-extrabold uppercase tracking-wide text-sky-300">
                            {f.name}
                          </p>
                          {isNew && (
                            <span className="inline-flex shrink-0 animate-pulse items-center gap-1 rounded-full bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-slate-950 shadow-[0_0_12px_rgba(251,191,36,0.65)]">
                              {idx === 0 ? "★ LATEST" : "NEW"}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-[10px] font-semibold text-slate-400">
                          {f.size >= 1024 * 1024
                            ? `${(f.size / (1024 * 1024)).toFixed(1)} MB`
                            : `${Math.max(1, Math.round(f.size / 1024))} KB`}
                        </p>
                      </div>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                          fType === "VIDEO"
                            ? "border-rose-400/40 bg-rose-500/15 text-rose-300"
                            : fType === "ZIP"
                              ? "border-amber-400/40 bg-amber-500/15 text-amber-300"
                              : "border-emerald-400/40 bg-emerald-500/15 text-emerald-400"
                        }`}
                      >
                        {fType === "VIDEO" ? (
                          <PlaySquare className="h-3 w-3" />
                        ) : fType === "ZIP" ? (
                          <FileArchive className="h-3 w-3" />
                        ) : (
                          <Download className="h-3 w-3 animate-bounce" />
                        )}
                        {fType}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          ) : (
            <a
              href={apkFileUrl?.trim() || "/resources"}
              download={apkFileUrl?.startsWith("/uploads/") ? true : undefined}
              target={apkFileUrl?.trim() ? "_blank" : undefined}
              rel={apkFileUrl?.trim() ? "noreferrer" : undefined}
              className="group flex items-center justify-between gap-3 rounded-xl border border-sky-400/20 bg-[#132238] px-4 py-3 transition-all duration-200 hover:border-emerald-400/50 hover:bg-[#172a45] active:scale-[0.99]"
            >
              <span className="truncate text-xs font-extrabold uppercase tracking-wide text-sky-300">
                {productName} APK / FILE
              </span>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">
                <Download className="h-3 w-3 animate-bounce" />
                {apkFileUrl?.includes("mediafire") ? "MEDIAFIRE" : "APK"}
              </span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function SetupDownloadsButton({
  productName,
  setupVideoUrl,
  apkFileUrl,
  className = "",
}: {
  productName: string;
  setupVideoUrl?: string | null;
  apkFileUrl?: string | null;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          className ||
          "inline-flex items-center gap-1.5 rounded-full border border-sky-400/35 bg-[#0d1829] px-3.5 py-1.5 text-xs font-extrabold text-sky-300 shadow transition hover:bg-[#132238]"
        }
      >
        <FolderOpen className="h-3.5 w-3.5" />
        FILE &amp; SETUP
      </button>
      {open && (
        <SetupDownloadsModal
          productName={productName}
          setupVideoUrl={setupVideoUrl}
          apkFileUrl={apkFileUrl}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
