/**
 * The single source of truth for which languages exist and how they appear in
 * the URL (ADR 0001).
 *
 * French has no prefix, English lives under `/en`, and `/fr/...` redirects to
 * the unprefixed address. The proxy rewrites `/projets` to `/fr/projets`
 * internally; every page is prerendered in both languages.
 *
 * Two next-intl defaults are off on purpose:
 * - `localeDetection`: with "as-needed", it redirects any unprefixed page for an
 *   English browser, so a shared link would not keep its language. Only the home
 *   page detects, and `proxy.ts` handles it.
 * - `alternateLinks`: its `Link` header would announce an English version of
 *   every page, untranslated entries included.
 */
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
  localePrefix: "as-needed",
  localeDetection: false,
  alternateLinks: false,
});

/** The language a page renders in. Serializable, so it crosses `use cache`. */
export type Locale = (typeof routing.locales)[number];

/** Narrows an unknown segment value, e.g. the `[locale]` catch-all. */
export function isLocale(value: unknown): value is Locale {
  return routing.locales.includes(value as Locale);
}
