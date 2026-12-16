import { Trophy, Medal } from "lucide-react";
import type { TopBuyerDTO } from "@/lib/types";
import { taka } from "@/lib/format";

const MEDAL_STYLES = [
  "bg-amber-100 text-amber-500",
  "bg-slate-200 text-slate-500",
  "bg-orange-100 text-orange-400",
];

export default function TopBuyers({ buyers }: { buyers: TopBuyerDTO[] }) {
  if (buyers.length === 0) return null;
  return (
    <section className="mx-auto mt-20 w-full max-w-2xl">
      <div className="relative">
        <span className="btn-gradient absolute -top-4 left-6 z-10 flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-extrabold shadow-lg">
          <Trophy className="h-4 w-4" />
          TOP BUYERS
        </span>
        <div className="card-shadow space-y-3 rounded-[24px] bg-white p-5 pt-9">
          {buyers.map((b, i) => (
            <div
              key={b.id}
              className="flex items-center gap-3 rounded-2xl bg-lav-soft/60 px-4 py-3"
            >
              <span
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${MEDAL_STYLES[i % MEDAL_STYLES.length]}`}
              >
                <Medal className="h-5 w-5" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-bold">{b.name}</span>
                <span className="mt-0.5 flex items-center gap-2">
                  <span className="rounded-full bg-[#fbe7f8] px-2 py-0.5 text-[10px] font-bold text-magenta">
                    Top Member
                  </span>
                  <span className="text-xs text-muted">
                    •{b.orders} {b.orders === 1 ? "order" : "orders"}
                  </span>
                </span>
              </span>
              <span className="text-right">
                <span className="block text-lg font-extrabold text-magenta">
                  {taka(b.spent)}
                </span>
                <span className="block text-[9px] font-semibold tracking-[0.18em] text-muted">
                  TOTAL SPENT
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
