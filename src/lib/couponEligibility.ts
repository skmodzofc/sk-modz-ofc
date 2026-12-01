export function parsePlanDays(label: string): number | null {
  const s = (label || "").trim().toLowerCase();
  if (!s) return null;
  if (/\b(lifetime|permanent|unlimited|forever)\b/.test(s)) return 9999;
  if (/\b(weekly|1\s*week)\b/.test(s)) return 7;
  if (/\b(monthly|1\s*month)\b/.test(s)) return 30;
  if (/\b(yearly|annual|1\s*year)\b/.test(s)) return 365;
  const m = s.match(/(\d+(?:\.\d+)?)\s*(hours?|hrs?|h|days?|dy|d|weeks?|wks?|w|months?|mos?|m|years?|yrs?|y)(?![a-z])/i);
  if (!m) return null;
  const n = Number(m[1]);
  if (!Number.isFinite(n)) return null;
  const u = m[2].toLowerCase();
  if (u.startsWith("h")) return n / 24;
  if (u.startsWith("w")) return n * 7;
  if (u.startsWith("m")) return n * 30;
  if (u.startsWith("y")) return n * 365;
  return n;
}

export function isPlanCouponEligible(label: string): boolean {
  const days = parsePlanDays(label);
  return days === null ? true : days >= 7;
}
