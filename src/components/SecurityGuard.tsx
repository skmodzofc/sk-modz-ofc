"use client";

import { useEffect, useState } from "react";

export default function SecurityGuard() {
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const isEditable = (t: EventTarget | null) => {
      if (!(t instanceof HTMLElement)) return false;
      const tag = t.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || t.isContentEditable;
    };

    const onContextMenu = (e: MouseEvent) => {
      if (!isEditable(e.target)) e.preventDefault();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const k = (e.key || "").toUpperCase();
      const ctrl = e.ctrlKey || e.metaKey;
      if (
        k === "F12" ||
        (ctrl && e.shiftKey && (k === "I" || k === "J" || k === "C" || k === "K")) ||
        (e.metaKey && e.altKey && (k === "I" || k === "J" || k === "C" || k === "U")) ||
        (ctrl && (k === "U" || k === "S"))
      ) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    const onDragStart = (e: DragEvent) => {
      if (!isEditable(e.target)) e.preventDefault();
    };

    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("dragstart", onDragStart);

    const isDesktop =
      typeof window !== "undefined" &&
      window.matchMedia?.("(pointer: fine)").matches &&
      (navigator.maxTouchPoints ?? 0) === 0;

    let timer: ReturnType<typeof setInterval> | null = null;
    if (isDesktop) {
      const check = () => {
        const dockOpen =
          window.outerWidth - window.innerWidth > 170 ||
          window.outerHeight - window.innerHeight > 190;
        setBlocked(dockOpen);
      };
      check();
      timer = setInterval(check, 1200);
    }

    return () => {
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("keydown", onKeyDown, true);
      document.removeEventListener("dragstart", onDragStart);
      if (timer) clearInterval(timer);
    };
  }, []);

  if (!blocked) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-slate-950/95 p-6 text-center text-white">
      <div className="max-w-sm rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-rose-400">
          Security Protection Active
        </p>
        <h2 className="mt-2 text-lg font-extrabold">Developer Tools Disabled</h2>
        <p className="mt-2 text-xs text-slate-300">
          Inspecting or viewing source is disabled on SK MODZ OFC. Close Developer Tools to continue.
        </p>
      </div>
    </div>
  );
}
