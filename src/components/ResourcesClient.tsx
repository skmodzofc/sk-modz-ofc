"use client";

import { useMemo, useState } from "react";
import { Search, PlayCircle, Download, BadgeCheck } from "lucide-react";

export type TutorialDTO = {
  id: number;
  name: string;
  description: string;
  image: string;
  videoUrl: string;
  downloads: { label: string; url: string }[];
};

export default function ResourcesClient({
  tutorials,
}: {
  tutorials: TutorialDTO[];
}) {
  const [q, setQ] = useState("");
  const list = useMemo(
    () =>
      tutorials.filter((t) =>
        t.name.toLowerCase().includes(q.trim().toLowerCase())
      ),
    [tutorials, q]
  );

  return (
    <>
      <div className="relative mx-auto mt-6 max-w-xl">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Find a product tutorial..."
          className="card-shadow w-full rounded-full border border-transparent bg-white py-3.5 pl-12 pr-5 text-sm outline-none focus:border-magenta"
        />
      </div>

      {list.length === 0 ? (
        <p className="mt-12 text-center text-sm text-muted">
          No tutorial found for “{q}”.
        </p>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((t) => (
            <article
              key={t.id}
              className="card-shadow overflow-hidden rounded-[24px] bg-white"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={t.image}
                alt={t.name}
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
              <div className="p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-extrabold">{t.name}</h3>
                  <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[9px] font-bold tracking-wider text-white">
                    OFFICIAL GUIDE
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-bold text-online">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    READY
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {t.description}
                </p>
                {t.videoUrl && (
                  <a
                    href={t.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-gradient mt-4 flex items-center justify-center gap-2 rounded-full py-2.5 text-sm font-bold"
                  >
                    <PlayCircle className="h-4.5 w-4.5" />
                    WATCH TUTORIAL
                  </a>
                )}
                {t.downloads
                  .filter((d) => d.url)
                  .map((d) => (
                    <a
                      key={d.label}
                      href={d.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 flex items-center justify-center gap-2 rounded-full border border-line py-2.5 text-sm font-bold hover:border-magenta hover:text-magenta"
                    >
                      <Download className="h-4 w-4" />
                      {d.label}
                    </a>
                  ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}
