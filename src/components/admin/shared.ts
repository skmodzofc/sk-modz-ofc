export async function api<T = unknown>(
  path: string,
  opts: { method?: string; body?: unknown } = {}
): Promise<T> {
  const res = await fetch(path, {
    method: opts.method ?? "GET",
    headers: opts.body ? { "Content-Type": "application/json" } : undefined,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as { error?: string }).error || "Request failed");
  return data as T;
}

export const inputCls =
  "w-full rounded-xl border border-line bg-white px-3 py-2 text-sm outline-none focus:border-magenta";
export const labelCls =
  "block text-[11px] font-bold tracking-[0.14em] text-muted mb-1";
export const btnPrimary =
  "btn-gradient rounded-full px-5 py-2 text-sm font-bold disabled:opacity-60";
export const btnGhost =
  "rounded-full border border-line px-4 py-1.5 text-xs font-bold hover:border-magenta hover:text-magenta";
export const cardCls = "card-shadow rounded-[24px] bg-white p-5";

export function fmtDate(d: string) {
  return new Date(d).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

export const STATUS_STYLES: Record<string, string> = {
  DELIVERED: "bg-emerald-100 text-emerald-700",
  PAID: "bg-blue-100 text-blue-700",
  PENDING: "bg-amber-100 text-amber-700",
  FAILED: "bg-rose-100 text-rose-600",
  AVAILABLE: "bg-emerald-100 text-emerald-700",
  SOLD: "bg-slate-200 text-slate-600",
};
