import type { Locale } from "@/data/profile";

const monthFormatters = new Map<Locale, Intl.DateTimeFormat>();

/** "2026-07" → "Jul 2026" / "juil. 2026". UTC keeps server and client output identical. */
export function formatMonth(value: string, locale: Locale): string {
  if (!/^\d{4}-\d{2}$/.test(value)) return value;
  let formatter = monthFormatters.get(locale);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" });
    monthFormatters.set(locale, formatter);
  }
  return formatter.format(new Date(`${value}-01T00:00:00Z`));
}

export function formatRange(start: string, end: string | null, locale: Locale, presentLabel: string): string {
  return `${formatMonth(start, locale)} — ${end ? formatMonth(end, locale) : presentLabel}`;
}

/** "https://www.linkedin.com/in/x" → "linkedin.com/in/x". */
export function displayUrl(url: string): string {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

/** Zero-padded index used in editorial labels: 1 → "01". */
export function pad(index: number): string {
  return String(index).padStart(2, "0");
}
