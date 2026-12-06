import { currencyTypes, DEFAULT_CURRENCY } from "@/types/shipping-rate";

/** Live rates to fill a quote option's rate: QAR per 1 unit of each currency, and when the feed last updated. */
export type QarRates = { rates: Partial<Record<string, number>>; updated_at: string | null };

/** Free feed, no key, updated daily (attribution shown where the rate is filled in). */
export const FX_FEED_URL = `https://open.er-api.com/v6/latest/${DEFAULT_CURRENCY}`;

/** The feed gives units per 1 QAR; we store QAR per 1 unit, rounded like fx_rate (6 decimals). */
export function qarRatesFrom(feed: unknown): QarRates | null {
  const f = feed as { result?: unknown; rates?: Record<string, unknown>; time_last_update_unix?: unknown } | null;
  if (!f || f.result !== "success" || !f.rates) return null;
  const rates: Partial<Record<string, number>> = {};
  for (const code of currencyTypes) {
    const perQar = Number(f.rates[code]);
    if (code !== DEFAULT_CURRENCY && Number.isFinite(perQar) && perQar > 0) rates[code] = Math.round((1 / perQar) * 1e6) / 1e6;
  }
  if (!Object.keys(rates).length) return null;
  const at = Number(f.time_last_update_unix);
  return { rates, updated_at: Number.isFinite(at) && at > 0 ? new Date(at * 1000).toISOString() : null };
}

/** Today's rates, cached for 6 hours across requests; null when the feed is down (the rate is then typed in). */
export async function getQarRates(): Promise<QarRates | null> {
  try {
    const res = await fetch(FX_FEED_URL, { next: { revalidate: 21600 }, signal: AbortSignal.timeout(5000) });
    return res.ok ? qarRatesFrom(await res.json()) : null;
  } catch {
    return null;
  }
}
