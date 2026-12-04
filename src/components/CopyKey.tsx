"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyKey({
  value,
  compact = false,
}: {
  value: string;
  compact?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };
  return (
    <button
      type="button"
      onClick={copy}
      className={
        compact
          ? "inline-flex shrink-0 items-center gap-1 rounded-lg border border-line bg-white px-2.5 py-1 text-[10px] font-extrabold text-magenta shadow-xs transition hover:border-magenta active:scale-95"
          : "flex shrink-0 items-center gap-1.5 rounded-full bg-lav px-3.5 py-1.5 text-xs font-bold text-magenta"
      }
    >
      {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}
