/** ৳1,870 style — used for balances and totals. */
export function taka(n: number): string {
  return "৳" + n.toLocaleString("en-US");
}

/** Card price amount as shown on product cards, e.g. 70৳ / 1500৳ (no commas). */
export function cardPrice(n: number): string {
  return `${n}৳`;
}
