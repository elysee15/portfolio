import type { MetadataRoute } from "next";

import { buildSitemap } from "@/features/seo/models/sitemap";
import { routing } from "@/i18n/routing";
import { getEntries, getEntryLocales } from "@/server/content-loader";

/**
 * `/sitemap.xml`. Entries and their dates come from the default locale, the one
 * translation guaranteed to be complete.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const locale = routing.defaultLocale;

  const collections = await Promise.all([
    getEntries("projets", locale),
    getEntries("blog", locale),
    getEntries("notes", locale),
  ]);

  return buildSitemap(
    await Promise.all(
      collections.flat().map(async (meta) => ({
        meta,
        writtenIn: await getEntryLocales(meta.collection, meta.slug),
      })),
    ),
  );
}
