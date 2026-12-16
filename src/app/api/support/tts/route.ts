import { NextResponse } from "next/server";
import { db } from "@/lib/db";

function pcmToWav(pcm: Buffer, sampleRate = 24000): Buffer {
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

async function googleTranslateMp3(text: string): Promise<Buffer | null> {
  const isBn = /[\u0980-\u09FF]/.test(text);
  const tl = isBn ? "bn" : "en";
  const words = text.split(/\s+/);
  const chunks: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > 170) {
      if (cur) chunks.push(cur.trim());
      cur = w;
    } else {
      cur = (cur + " " + w).trim();
    }
  }
  if (cur) chunks.push(cur.trim());

  const bufs: Buffer[] = [];
  for (const c of chunks.slice(0, 8)) {
    try {
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${tl}&client=tw-ob&q=${encodeURIComponent(c)}`;
      const r = await fetch(url, {
        headers: { "User-Agent": "Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120.0.0.0 Mobile Safari/537.36" },
      });
      if (r.ok) bufs.push(Buffer.from(await r.arrayBuffer()));
    } catch {}
  }
  return bufs.length ? Buffer.concat(bufs) : null;
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const text = String(body?.text ?? "").replace(/\*+|#+|`/g, "").replace(/\s+/g, " ").trim().slice(0, 1000);
  if (!text) return NextResponse.json({ error: "No text" }, { status: 400 });

  const keyRow = await db.setting.findUnique({ where: { key: "gemini_api_key" } }).catch(() => null);
  const apiKey = keyRow?.value || process.env.GEMINI_API_KEY || "";

  if (apiKey) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Aoede" } } },
            },
          }),
        }
      );
      if (res.ok) {
        const d = await res.json();
        const b64 = d?.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
        if (b64) {
          const wav = pcmToWav(Buffer.from(b64, "base64"));
          return new NextResponse(new Uint8Array(wav), {
            headers: { "Content-Type": "audio/wav", "Cache-Control": "no-store" },
          });
        }
      }
    } catch {}
  }

  const mp3 = await googleTranslateMp3(text);
  if (mp3) {
    return new NextResponse(new Uint8Array(mp3), {
      headers: { "Content-Type": "audio/mpeg", "Cache-Control": "no-store" },
    });
  }
  return NextResponse.json({ error: "TTS unavailable" }, { status: 503 });
}
