export const locales = ["bn", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "bn";

export const hasLocale = (l: string): l is Locale => (locales as readonly string[]).includes(l);

/** Public URL for a path in a locale. Bangla lives at the root, English under /en. */
export function href(lang: Locale, path = "/") {
  const p = path.startsWith("/") ? path : `/${path}`;
  if (lang === "bn") return p;
  return p === "/" ? "/en" : `/en${p}`;
}

export const numberFmt = (lang: Locale) => new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en-GB");
export const monthFmt = (lang: Locale) =>
  new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
// Fixed labels: Node and browser ICU disagree on short Bangla month names, which breaks hydration.
const SHORT_MONTHS = {
  bn: ["জানু", "ফেব্রু", "মার্চ", "এপ্রি", "মে", "জুন", "জুলা", "আগ", "সেপ্টে", "অক্টো", "নভে", "ডিসে"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};
export const shortMonthFmt = (lang: Locale) => ({ format: (d: Date) => SHORT_MONTHS[lang][d.getUTCMonth()] });

/** Pick the localized field, falling back to Bangla. */
export function t<T extends Record<string, unknown>>(obj: T, key: string, lang: Locale): string {
  return (obj[`${key}_${lang}`] as string) || (obj[`${key}_bn`] as string) || "";
}
