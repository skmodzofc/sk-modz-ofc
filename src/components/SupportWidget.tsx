"use client";

import { useEffect, useRef, useState } from "react";
import { X, Send, Mic, MicOff, Volume2, Sparkles } from "lucide-react";

type Msg = { role: "user" | "model"; text: string };

const QUICK_PROMPTS = [
  "আমার অর্ডারের কী (Key) কই?",
  "bKash / Nagad দিয়ে টাকা অ্যাড করব কীভাবে?",
  "Key Reset করব কীভাবে?",
];

function SupportAgentIcon({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M3 12a9 9 0 0 1 18 0" />
      <path d="M21 12v3a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
      <path d="M3 12v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3" />
      <circle cx="12" cy="10" r="3" />
      <path d="M8.5 19.5a5.5 5.5 0 0 1 7 0" />
    </svg>
  );
}

export default function SupportWidget() {
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: "model",
      text: "আসসালামু আলাইকুম! আমি SK MODZ OFC-এর ২৪/৭ AI সাপোর্টার। অর্ডার, পেমেন্ট, কী রিসেট বা যেকোনো সমস্যায় বাংলা, ইংরেজি বা ভয়েসে জিজ্ঞাসা করুন।",
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [listening, setListening] = useState(false);
  const [lang, setLang] = useState<"bn-BD" | "en-US">("bn-BD");
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ttsCache = useRef(new Map<string, string>());
  const speakSeq = useRef(0);
  const recRef = useRef<{ stop: () => void } | null>(null);

  useEffect(() => {
    fetch("/api/support/chat", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setEnabled(Boolean(d?.enabled)))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs.length, open, busy]);

  if (!enabled) return null;

  const stopAudio = () => {
    speakSeq.current += 1;
    try {
      audioRef.current?.pause();
    } catch {}
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try { window.speechSynthesis.cancel(); } catch {}
    }
    setSpeakingIdx(null);
  };

  const sendMsg = async (textOverride?: string) => {
    const text = (textOverride ?? input).trim();
    if (!text || busy) return;
    setMsgs((prev) => [...prev, { role: "user", text }]);
    if (!textOverride) setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/support/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history: msgs.slice(1).slice(-6) }),
      });
      const data = await res.json().catch(() => ({}));
      setMsgs((prev) => [
        ...prev,
        { role: "model", text: res.ok && data.reply ? data.reply : data.error || "Sorry, please try again." },
      ]);
    } catch {
      setMsgs((prev) => [...prev, { role: "model", text: "Network error. Please try again." }]);
    } finally {
      setBusy(false);
    }
  };

  const toggleVoice = () => {
    if (listening && recRef.current) {
      try { recRef.current.stop(); } catch {}
      setListening(false);
      return;
    }
    const SR =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;
    if (!SR) {
      alert("Voice input is not supported in this browser.");
      return;
    }
    const rec = new SR() as {
      lang: string;
      interimResults: boolean;
      onstart: () => void;
      onend: () => void;
      onerror: () => void;
      onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
      start: () => void;
      stop: () => void;
    };
    recRef.current = rec;
    rec.lang = lang;
    rec.interimResults = false;
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    rec.onresult = (e) => {
      const said = e.results?.[0]?.[0]?.transcript;
      if (said) void sendMsg(said);
    };
    rec.start();
  };

  const speak = async (rawText: string, idx: number) => {
    const wasSame = speakingIdx === idx;
    stopAudio();
    if (wasSame) return;
    const clean = rawText.replace(/\*+|#+|`/g, "").replace(/\s+/g, " ").trim();
    if (!clean) return;
    setSpeakingIdx(idx);
    const seq = ++speakSeq.current;

    try {
      let url = ttsCache.current.get(clean);
      if (!url) {
        const res = await fetch("/api/support/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: clean }),
        });
        if (seq !== speakSeq.current) return;
        if (res.ok) {
          const blob = await res.blob();
          url = URL.createObjectURL(blob);
          ttsCache.current.set(clean, url);
        }
      }
      if (url && audioRef.current && seq === speakSeq.current) {
        audioRef.current.src = url;
        audioRef.current.onended = () => { if (seq === speakSeq.current) setSpeakingIdx(null); };
        audioRef.current.onerror = () => { if (seq === speakSeq.current) setSpeakingIdx(null); };
        await audioRef.current.play();
        return;
      }
    } catch {}

    if (seq === speakSeq.current) setSpeakingIdx(null);
  };

  return (
    <>
      <audio ref={audioRef} playsInline className="hidden" />
      <div className="fixed bottom-20 right-4 z-40 flex items-center gap-2.5 lg:bottom-6">
        <div className="relative">
          {!open && <span className="absolute inset-0 animate-ping rounded-full bg-fuchsia-500/40" />}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="AI Support"
            className="btn-gradient relative flex h-14 w-14 flex-col items-center justify-center rounded-full shadow-[0_10px_28px_rgba(192,75,242,0.5)] ring-2 ring-white/40 transition-transform active:scale-95"
          >
            {open ? (
              <X className="h-6 w-6" />
            ) : (
              <>
                <SupportAgentIcon className="h-6 w-6" />
                <span className="text-[7px] font-black tracking-wider">SUPPORT</span>
              </>
            )}
            {!open && <span className="absolute right-0.5 top-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-400" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="modal-pop fixed bottom-36 right-3 z-50 flex h-[450px] w-[350px] max-w-[92vw] flex-col overflow-hidden rounded-[26px] bg-white shadow-2xl lg:bottom-24 lg:right-6">
          <div className="btn-gradient flex items-center justify-between px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="relative grid h-9 w-9 place-items-center rounded-full bg-white/20">
                <SupportAgentIcon className="h-5 w-5" />
                <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border border-white bg-emerald-400" />
              </div>
              <div>
                <p className="flex items-center gap-1 text-sm font-extrabold leading-tight">
                  Customer Support <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                </p>
                <p className="text-[10px] opacity-90">24/7 Live AI · Bangla / English</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setLang((l) => (l === "bn-BD" ? "en-US" : "bn-BD"))}
              className="rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-bold hover:bg-white/30"
            >
              {lang === "bn-BD" ? "🎤 বাংলা" : "🎤 EN"}
            </button>
          </div>

          <div className="flex-1 space-y-2.5 overflow-y-auto p-3.5 text-xs">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 leading-relaxed shadow-sm ${
                    m.role === "user" ? "btn-gradient rounded-br-sm" : "bg-lav-soft text-ink rounded-bl-sm"
                  }`}
                >
                  {m.text}
                  {m.role === "model" && (
                    <button
                      type="button"
                      onClick={() => void speak(m.text, i)}
                      className={`ml-2 inline-flex h-6 w-6 items-center justify-center rounded-full align-middle transition ${
                        speakingIdx === i ? "bg-emerald-500 text-white" : "bg-white/60 text-magenta opacity-80 hover:opacity-100"
                      }`}
                      title="Listen"
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}

            {msgs.length === 1 && !busy && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {QUICK_PROMPTS.map((qp) => (
                  <button
                    key={qp}
                    type="button"
                    onClick={() => void sendMsg(qp)}
                    className="rounded-full border border-line bg-lav-soft px-3 py-1.5 text-[11px] font-semibold text-magenta hover:border-magenta"
                  >
                    {qp}
                  </button>
                ))}
              </div>
            )}

            {busy && (
              <div className="inline-flex items-center gap-1 rounded-2xl bg-lav-soft px-3.5 py-2.5">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-magenta [animation-delay:-0.3s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-magenta [animation-delay:-0.15s]" />
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-magenta" />
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendMsg();
            }}
            className="flex items-center gap-1.5 border-t border-line p-2.5"
          >
            <button
              type="button"
              onClick={toggleVoice}
              title="Voice Input"
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition ${
                listening ? "bg-rose-500 text-white animate-pulse" : "bg-lav-soft text-magenta"
              }`}
            >
              {listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            </button>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="লিখুন বা মাইকে বলুন..."
              className="w-full rounded-full border border-line px-3.5 py-2 text-xs outline-none focus:border-magenta"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              className="btn-gradient grid h-9 w-9 shrink-0 place-items-center rounded-full disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
