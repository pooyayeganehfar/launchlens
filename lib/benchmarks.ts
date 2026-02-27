// Iran-focused normalization helpers for numeric estimates
export function normalizeMarketSize(toman?: number) {
  if (!toman || toman <= 0) return 10;
  // scale by log of millions of toman
  const mln = toman / 1e6;
  const score = Math.min(100, Math.max(0, Math.round(10 + Math.log10(mln) * 20)));
  return Number.isFinite(score) ? score : 10;
}

export function normalizeRevenue(toman?: number) {
  if (!toman || toman <= 0) return 5;
  const mln = toman / 1e6;
  const score = Math.min(100, Math.max(0, Math.round(8 + Math.log10(mln) * 18)));
  return Number.isFinite(score) ? score : 5;
}

export function normalizeMAU(mau?: number) {
  if (!mau || mau <= 0) return 5;
  const score = Math.min(100, Math.max(0, Math.round(10 + Math.log10(mau) * 20)));
  return Number.isFinite(score) ? score : 5;
}

export function normalizeCAC(cacToman?: number) {
  if (!cacToman || cacToman <= 0) return 50;
  // Lower CAC is better. Use inverse log scale.
  const score = Math.max(0, Math.min(100, Math.round(100 - Math.log10(cacToman + 1) * 18)));
  return Number.isFinite(score) ? score : 50;
}

export function normalizeLtvCac(ltvToman?: number, cacToman?: number) {
  if (!ltvToman || !cacToman || cacToman <= 0) return 30;
  const ratio = ltvToman / cacToman;
  // ratio >3 => excellent
  if (ratio >= 5) return 100;
  if (ratio >= 3) return 85;
  if (ratio >= 1.5) return 60;
  if (ratio >= 1) return 40;
  return 20;
}
