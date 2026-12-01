"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { X, ShieldCheck, Eye, EyeOff } from "lucide-react";

function GoogleIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.9-.1-1.5-.3-2.2H12v4.3h6.5c-.1 1.1-.8 2.7-2.4 3.8l3.7 2.9c2.3-2.1 3.7-5.2 3.7-8.8z" />
      <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.7-2.9c-1 .7-2.4 1.2-4.2 1.2-3.2 0-5.9-2.1-6.8-5l-3.9 3C3.3 21.3 7.3 24 12 24z" />
      <path fill="#FBBC05" d="M5.2 14.4c-.2-.7-.4-1.5-.4-2.4s.1-1.7.4-2.4l-3.9-3C.5 8.2 0 10 0 12s.5 3.8 1.3 5.4l3.9-3z" />
      <path fill="#EA4335" d="M12 4.7c1.8 0 3 .8 3.7 1.4l3.3-3.2C17.9 1.1 15.2 0 12 0 7.3 0 3.3 2.7 1.3 6.6l3.9 3c.9-2.8 3.6-4.9 6.8-4.9z" />
    </svg>
  );
}

const inputCls =
  "w-full rounded-2xl border border-line bg-white px-4 py-3 text-sm font-medium outline-none placeholder:text-muted focus:border-magenta";
const labelCls =
  "mb-1.5 block text-[11px] font-semibold tracking-[0.18em] text-muted";

export default function AuthModal() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [gender, setGender] = useState("Male");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [googleOn, setGoogleOn] = useState(false);

  useEffect(() => {
    fetch("/api/auth/providers")
      .then((r) => r.json())
      .then((d) => setGoogleOn(!!d.google))
      .catch(() => setGoogleOn(false));
  }, []);

  const openModal = useCallback(() => {
    setMode("login");
    setError("");
    setNote("");
    setPassword("");
    setOpen(true);
  }, []);

  useEffect(() => {
    window.addEventListener("open-auth", openModal);
    return () => window.removeEventListener("open-auth", openModal);
  }, [openModal]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open ]);

  if (!open) return null;

  const switchMode = (m: "login" | "register") => {
    setMode(m);
    setError("");
    setNote("");
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch(
        mode === "login" ? "/api/auth/login" : "/api/auth/register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            mode === "login"
              ? { email, password }
              : { name, email, password, gender }
          ),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }
      setOpen(false);
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const googleClick = () => {
    if (googleOn) {
      window.location.href = "/api/auth/google";
    } else {
      setNote("Google sign-in activates once the site owner adds the Google keys in settings.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-[2px] sm:items-center"
      onClick={(e) => e.target === e.currentTarget && setOpen(false)}
    >
      <div className="modal-pop relative w-full max-w-md rounded-[24px] bg-white p-6">
        <button
          onClick={() => setOpen(false)}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-lav-soft text-ink-soft hover:text-magenta"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-col items-center text-center">
          <span className="btn-gradient grid h-14 w-14 place-items-center rounded-3xl">
            <ShieldCheck className="h-7 w-7 text-white" />
          </span>
          <h3 className="mt-3 text-xl font-extrabold">
            {mode === "login" ? "Secure Login" : "Join Market"}
          </h3>
          <p className="text-sm text-muted">
            {mode === "login"
              ? "Access your SK MODZ OFC account"
              : "Create your SK MODZ OFC account"}
          </p>
        </div>

        <form onSubmit={submit} className="mt-5 space-y-3.5">
          {mode === "register" && (
            <>
              <div>
                <label className={labelCls}>FULL NAME</label>
                <input
                  className={inputCls}
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className={labelCls}>GENDER</label>
                <div className="flex gap-2">
                  {["Male", "Female", "Other"].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGender(g)}
                      className={`flex-1 rounded-full py-2 text-sm font-bold ${
                        gender === g
                          ? "btn-gradient"
                          : "bg-lav-soft text-ink-soft hover:text-magenta"
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          <div>
            <label className={labelCls}>EMAIL ADDRESS</label>
            <input
              className={inputCls}
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className={labelCls}>PASSWORD</label>
            <div className="relative">
              <input
                className={`${inputCls} pr-11`}
                type={showPw ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                aria-label={showPw ? "Hide password" : "Show password"}
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-magenta"
              >
                {showPw ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            {mode === "login" && (
              <div className="mt-1.5 text-right">
                <button
                  type="button"
                  onClick={() =>
                    setNote("Password reset is handled by the site admin. Please contact support from the footer links.")
                  }
                  className="text-xs font-semibold text-magenta"
                >
                  Forgot Password?
                </button>
              </div>
            )}
          </div>

          {error && (
            <p className="rounded-xl bg-rose-50 px-3 py-2 text-sm font-medium text-rose-600">
              {error}
            </p>
          )}
          {note && (
            <p className="rounded-xl bg-lav-soft px-3 py-2 text-sm font-medium text-ink-soft">
              {note}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="btn-gradient w-full rounded-full py-3 font-extrabold disabled:opacity-60"
          >
            {busy
              ? "PLEASE WAIT..."
              : mode === "login"
                ? "SIGN IN NOW"
                : "REGISTER ACCOUNT"}
          </button>
        </form>

        <div className="my-4 flex items-center gap-3 text-[11px] font-semibold tracking-[0.18em] text-muted">
          <span className="h-px flex-1 bg-line" />
          {mode === "login" ? "OR CONTINUE WITH" : "SECURE SOCIAL LOGIN"}
          <span className="h-px flex-1 bg-line" />
        </div>

        <button
          onClick={googleClick}
          className="flex w-full items-center justify-center gap-2.5 rounded-full border border-line py-2.5 text-sm font-bold hover:border-magenta"
        >
          <GoogleIcon />
          Continue with Google
        </button>

        <p className="mt-4 text-center text-sm text-ink-soft">
          {mode === "login" ? (
            <>
              Don&apos;t have an account?{" "}
              <button
                onClick={() => switchMode("register")}
                className="font-bold text-magenta"
              >
                Create One
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                onClick={() => switchMode("login")}
                className="font-bold text-magenta"
              >
                Log In
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
