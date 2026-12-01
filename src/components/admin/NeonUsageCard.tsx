"use client";

import { useCallback, useEffect, useState } from "react";
import { Database, RefreshCw, Sparkles } from "lucide-react";
import { api, cardCls } from "./shared";

type TableInfo = { name: string; bytes: number; rows: number };

function fmtBytes(b: number) {
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  return `${(b / (1024 * 1024)).toFixed(2)} MB`;
}

function TurbineFan({ fast }: { fast: boolean }) {
  return (
    <div className="relative grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#090418] ring-2 ring-cyan-400/50 shadow-[0_0_20px_rgba(34,211,238,0.45)]">
      <span className="absolute inset-0 animate-ping rounded-full bg-cyan-400/20 [animation-duration:2.4s]" />
      <svg
        viewBox="0 0 32 32"
        className={`h-9 w-9 text-cyan-300 drop-shadow-[0_0_6px_rgba(34,211,238,0.8)] ${
          fast ? "animate-[spin_0.35s_linear_infinite]" : "animate-[spin_1.3s_linear_infinite]"
        }`}
        fill="currentColor"
      >
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <path
            key={deg}
            d="M16 16 C16 10, 21 6, 24 8 C26 9.5, 22 14, 16 16 Z"
            transform={`rotate(${deg} 16 16)`}
            opacity={deg % 120 === 0 ? 1 : 0.78}
          />
        ))}
        <circle cx="16" cy="16" r="3.4" fill="#e879f9" />
        <circle cx="16" cy="16" r="1.4" fill="#090418" />
      </svg>
    </div>
  );
}

export default function NeonUsageCard() {
  const [totalBytes, setTotalBytes] = useState(0);
  const [tables, setTables] = useState<TableInfo[]>([]);
  const [limitMb, setLimitMb] = useState<1024 | 512>(1024);
  const [loading, setLoading] = useState(true);
  const [cleaning, setCleaning] = useState(false);
  const [cleanMsg, setCleanMsg] = useState("Auto-Clean Active");
  const [pulseTick, setPulseTick] = useState(0);

  const load = useCallback(() => {
    setLoading(true);
    api<{ totalBytes: number; tables: TableInfo[] }>("/api/admin/db-usage")
      .then((d) => {
        setTotalBytes(d.totalBytes || 0);
        setTables(d.tables || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const runClean = useCallback(async (manual = false) => {
    setCleaning(true);
    if (manual) setCleanMsg("Turbo Cleaning...");
    try {
      const d = await api<{ cleaned: number; totalBytes: number; tables: TableInfo[] }>(
        "/api/admin/db-usage",
        { method: "POST" }
      );
      setTotalBytes(d.totalBytes || 0);
      setTables(d.tables || []);
      setCleanMsg(d.cleaned > 0 ? `Purged ${d.cleaned} junk rows ✔` : "System Pure · 0 Junk");
    } catch {
      if (manual) setCleanMsg("Clean failed");
    } finally {
      setCleaning(false);
    }
  }, []);

  useEffect(() => {
    load();
    void runClean(false);
    const cleanTimer = setInterval(() => void runClean(false), 180000);
    const animTimer = setInterval(() => setPulseTick((t) => (t + 1) % 100), 1800);
    return () => {
      clearInterval(cleanTimer);
      clearInterval(animTimer);
    };
  }, [load, runClean]);

  const limitBytes = limitMb * 1024 * 1024;
  const usedPct = Math.min(100, (totalBytes / limitBytes) * 100);
  const freePct = Math.max(0, 100 - usedPct);
  const usedStr = usedPct < 0.01 && totalBytes > 0 ? usedPct.toFixed(3) : usedPct.toFixed(2);
  const freeStr = freePct.toFixed(2);

  // Smooth Bezier Market Wave from tables
  const chartList = [...tables].reverse();
  const maxB = Math.max(1, ...chartList.map((t) => t.bytes));
  const W = 340;
  const H = 108;
  const pts =
    chartList.length >= 2
      ? chartList.map((t, i) => {
          const x = (i / (chartList.length - 1)) * (W - 24) + 12;
          const jitter = ((pulseTick + i) % 3) * 1.4;
          const y = H - 18 - (t.bytes / maxB) * (H - 34) - jitter;
          return [x, Math.max(10, y)] as const;
        })
      : ([[12, H - 24], [W - 12, H - 24]] as const);

  let smoothD = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    const cx = ((x0 + x1) / 2).toFixed(1);
    smoothD += ` C${cx},${y0.toFixed(1)} ${cx},${y1.toFixed(1)} ${x1.toFixed(1)},${y1.toFixed(1)}`;
  }
  const areaD = `${smoothD} L${pts[pts.length - 1][0].toFixed(1)},${H} L${pts[0][0].toFixed(1)},${H} Z`;
  const lastPt = pts[pts.length - 1];

  return (
    <div className={`${cardCls} relative mt-6 overflow-hidden border border-fuchsia-500/25 bg-gradient-to-br from-[#0e071f] via-[#190c36] to-[#081a2d] text-white shadow-[0_20px_50px_-15px_rgba(168,85,247,0.45)]`}>
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-fuchsia-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-cyan-500/20 blur-3xl" />

      {/* Header + Big Turbo Fan */}
      <div className="relative flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => void runClean(true)}
            disabled={cleaning}
            title="Tap Turbo Fan to clean junk & cache"
            className="group relative focus:outline-none"
          >
            <TurbineFan fast={cleaning} />
          </button>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-sm font-black tracking-tight text-white">Neon Turbo Engine</h3>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[9px] font-extrabold text-emerald-300 ring-1 ring-emerald-400/30">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                LIVE
              </span>
            </div>
            <p className="mt-0.5 flex items-center gap-1 text-[11px] font-semibold text-cyan-200/80">
              <Sparkles className="h-3 w-3 text-fuchsia-400" />
              {cleanMsg}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setLimitMb((v) => (v === 1024 ? 512 : 1024))}
            className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-extrabold text-purple-100 backdrop-blur transition hover:border-cyan-400/50"
          >
            {limitMb === 1024 ? "1 GB = 100%" : "512 MB"}
          </button>
          <button
            type="button"
            onClick={load}
            disabled={loading}
            className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/10 text-cyan-300 transition hover:bg-white/20"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      {/* Main Telemetry Box */}
      <div className="relative mt-4 rounded-2xl border border-white/10 bg-black/35 p-4 backdrop-blur-md">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="flex items-center gap-1 text-[10px] font-extrabold tracking-widest text-fuchsia-300">
              <Database className="h-3 w-3" /> USED STORAGE
            </p>
            <p className="mt-0.5 text-3xl font-black tracking-tight text-white">
              {usedStr}%{" "}
              <span className="text-xs font-bold text-fuchsia-300">({fmtBytes(totalBytes)})</span>
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-extrabold tracking-widest text-emerald-300">AVAILABLE FREE</p>
            <p className="mt-0.5 text-xl font-black text-emerald-400">
              {freeStr}%{" "}
              <span className="text-xs font-bold text-emerald-200/80">
                ({fmtBytes(Math.max(0, limitBytes - totalBytes))})
              </span>
            </p>
          </div>
        </div>

        {/* 100% Dual-Segment Glowing Bar */}
        <div className="mt-3 flex h-3.5 w-full overflow-hidden rounded-full bg-emerald-500/15 p-0.5 ring-1 ring-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 via-purple-400 to-cyan-400 shadow-[0_0_14px_rgba(217,70,239,0.85)] transition-all duration-700"
            style={{ width: `${Math.max(usedPct, totalBytes > 0 ? 3.5 : 0)}%` }}
          />
        </div>

        {/* Smooth Animated Market Wave + Equalizer Bars */}
        <div className="mt-3.5 overflow-hidden rounded-xl border border-white/10 bg-[#070314]/90 pt-2">
          <svg viewBox={`0 0 ${W} ${H}`} className="h-28 w-full">
            <defs>
              <linearGradient id="waveArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d946ef" stopOpacity="0.5" />
                <stop offset="55%" stopColor="#8b5cf6" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id="waveLine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="50%" stopColor="#e879f9" />
                <stop offset="100%" stopColor="#34d399" />
              </linearGradient>
            </defs>
            {[24, 52, 80].map((gy) => (
              <line key={gy} x1="0" y1={gy} x2={W} y2={gy} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 4" />
            ))}
            {pts.map(([x, y], i) => (
              <line
                key={`b-${i}`}
                x1={x}
                y1={y + 4}
                x2={x}
                y2={H}
                stroke="rgba(34,211,238,0.18)"
                strokeWidth="4"
                strokeLinecap="round"
              />
            ))}
            <path d={areaD} fill="url(#waveArea)" className="transition-all duration-700" />
            <path d={smoothD} fill="none" stroke="url(#waveLine)" strokeWidth="2.8" strokeLinecap="round" className="transition-all duration-700" />
            {pts.map(([x, y], i) => (
              <circle key={`p-${i}`} cx={x} cy={y} r="2.8" fill="#f0abfc" />
            ))}
            <circle cx={lastPt[0]} cy={lastPt[1]} r="7" fill="#34d399" opacity="0.3" className="animate-ping" />
            <circle cx={lastPt[0]} cy={lastPt[1]} r="3.6" fill="#34d399" />
          </svg>
        </div>
      </div>

      {/* 2-Column Glowing Table Grid */}
      <div className="relative mt-3 grid grid-cols-2 gap-2">
        {tables.map((t) => {
          const barW = Math.max(8, Math.round((t.bytes / maxB) * 100));
          return (
            <div key={t.name} className="rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 backdrop-blur-sm">
              <div className="flex items-center justify-between gap-1 text-[11px]">
                <span className="truncate font-extrabold text-white">{t.name}</span>
                <span className="shrink-0 font-mono font-bold text-cyan-300">{fmtBytes(t.bytes)}</span>
              </div>
              <div className="mt-1.5 flex items-center gap-2">
                <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-fuchsia-400 to-cyan-400"
                    style={{ width: `${barW}%` }}
                  />
                </div>
                <span className="text-[9px] font-bold text-purple-200/60">{t.rows}r</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
