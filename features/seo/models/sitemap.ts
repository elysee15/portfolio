/**
 * The content of `/sitemap.xml`, as data.
 *
 * Only pages a visitor can reach are listed. `/cv` is here because it is a
 * page; the PDF in `public/` is not — a crawler finds it through the link.
 */

import type { MetadataRoute } from "next";

import { type Locale, routing } from "@/i18n/routing";
import type { EntryMeta } from "@/models/content/types";

import { languageAlternates, pageUrl } from "./site";

export interface SitemapEntry {
  meta: EntryMeta;
  /** The languages the entry is published in. */
  writtenIn: readonly Locale[];
}

/** Routes that exist regardless of content, with their relative weight. */
const staticRoutes: readonly { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/projets", priority: 0.9 },
  { path: "/blog", priority: 0.8 },
  { path: "/notes", priority: 0.7 },
  { path: "/cv", priority: 0.6 },
  { path: "/contact", priority: 0.5 },
];

/** Most recent date, or `""` when there is none: `new Date()` would make the route dynamic. */
function latest(entries: readonly SitemapEntry[]): string {
  return entries.reduce((date, { meta }) => (meta.date > date ? meta.date : date), "");
}

/** One item per language the page is written in, all declaring the same alternates. */
function localizedItems(
  path: string,
  writtenIn: readonly Locale[],
  item: Omit<MetadataRoute.Sitemap[number], "url" | "alternates">,
): MetadataRoute.Sitemap {
  const languages = languageAlternates(path, writtenIn);

  return writtenIn.map((locale) => ({
    url: pageUrl(path, locale),
    ...item,
    ...(languages ? { alternates: { languages } } : {}),
  }));
}

export function buildSitemap(entries: readonly SitemapEntry[]): MetadataRoute.Sitemap {
  const siteDate = latest(entries);

  const pages = staticRoutes.flatMap(({ path, priority }) =>
    localizedItems(path, routing.locales, {
      lastModified:
        latest(entries.filter(({ meta }) => path === `/${meta.collection}`)) || siteDate,
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority,
    }),
  );

  const details = entries.flatMap(({ meta, writtenIn }) =>
    localizedItems(`/${meta.collection}/${meta.slug}`, writtenIn, {
      lastModified: meta.date,
      changeFrequency: "yearly",
      priority: meta.collection === "projets" ? 0.8 : 0.6,
    }),
  );

  return [...pages, ...details];
}
