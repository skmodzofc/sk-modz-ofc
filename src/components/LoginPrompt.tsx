"use client";

import { ShieldCheck } from "lucide-react";

export default function LoginPrompt({ text }: { text: string }) {
  return (
    <div className="mx-auto w-full max-w-md px-4 py-16 text-center">
      <span className="btn-gradient mx-auto grid h-14 w-14 place-items-center rounded-3xl">
        <ShieldCheck className="h-7 w-7 text-white" />
      </span>
      <h1 className="mt-4 text-xl font-extrabold">Login Required</h1>
      <p className="mt-1.5 text-sm text-muted">{text}</p>
      <button
        onClick={() => window.dispatchEvent(new CustomEvent("open-auth"))}
        className="btn-gradient mt-5 rounded-full px-8 py-2.5 text-sm font-bold"
      >
        LOGIN
      </button>
    </div>
  );
}
