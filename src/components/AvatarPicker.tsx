"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Camera } from "lucide-react";

function resizeToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const size = 200;
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) return reject(new Error("Canvas unavailable"));
      const min = Math.min(img.width, img.height);
      const sx = (img.width - min) / 2;
      const sy = (img.height - min) / 2;
      ctx.drawImage(img, sx, sy, min, min, 0, 0, size, size);
      resolve(canvas.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Invalid image"));
    };
    img.src = url;
  });
}

export default function AvatarPicker({
  name,
  avatarUrl,
  size = "lg",
}: {
  name: string;
  avatarUrl?: string | null;
  size?: "sm" | "lg";
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(avatarUrl ?? null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const MAX_AVATAR_BYTES = 1024 * 1024; // 1 MB strict limit

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = "";
    if (!f) return;
    setErr("");
    if (!f.type.startsWith("image/")) {
      setErr("Only image files allowed.");
      return;
    }
    if (f.size > MAX_AVATAR_BYTES) {
      setErr("Max 1 MB image allowed!");
      return;
    }
    setBusy(true);
    try {
      const dataUrl = await resizeToDataUrl(f);
      const res = await fetch("/api/profile/avatar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ avatarUrl: dataUrl }),
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        setErr(d.error || "Upload failed");
        return;
      }
      setPreview(dataUrl);
      router.refresh();
    } catch {
      setErr("Invalid image file.");
    } finally {
      setBusy(false);
    }
  };

  const dim = size === "sm" ? "h-12 w-12 text-lg" : "mx-auto h-20 w-20 text-3xl";

  return (
    <div className={`relative inline-block ${size === "lg" ? "mx-auto" : "shrink-0"}`}>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={busy}
        title="Change Profile Picture"
        className={`btn-gradient relative grid ${dim} place-items-center overflow-hidden rounded-full font-extrabold ring-2 ring-white/30`}
      >
        {preview ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={preview} alt={name} className="h-full w-full object-cover" />
        ) : (
          name.charAt(0).toUpperCase()
        )}
      </button>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={busy}
        aria-label="Upload avatar"
        className="absolute -bottom-0.5 -right-0.5 grid h-6 w-6 place-items-center rounded-full border border-white bg-magenta text-white shadow"
      >
        <Camera className="h-3.5 w-3.5" />
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={onFile}
      />
      {err && (
        <p className="mt-1.5 whitespace-nowrap rounded-full bg-rose-100 px-2.5 py-0.5 text-center text-[10px] font-extrabold text-rose-600">
          {err}
        </p>
      )}
    </div>
  );
}
