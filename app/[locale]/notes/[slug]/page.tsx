import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";

import { Article } from "@/features/content/components/article";
import { MdxContent } from "@/features/content/components/mdx-content";
import { JsonLd } from "@/features/seo/components/json-ld";
import { getEntry, getEntryLocales, getSlugs } from "@/server/content-loader";
import { buildArticle, buildBreadcrumbs, buildGraph } from "@/features/seo/models/json-ld";
import { buildPageMetadata } from "@/features/seo/models/metadata";
import { ogImage } from "@/features/seo/models/og-url";

export async function generateStaticParams() {
  const slugs = await getSlugs("notes");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/notes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const entry = await getEntry("notes", slug, locale);
  if (!entry) return {};

  return buildPageMetadata({
    title: entry.meta.title,
    description: entry.meta.description || undefined,
    path: `/notes/${slug}`,
    locale,
    writtenIn: await getEntryLocales("notes", slug),
    type: "article",
    publishedTime: entry.meta.date,
    tags: entry.meta.tags,
    images: [ogImage({ locale, collection: "notes", slug, alt: entry.meta.title })],
  });
}

export default async function NotePage({ params }: PageProps<"/[locale]/notes/[slug]">) {
  const { slug } = await params;
  const locale = await getLocale();
  const entry = await getEntry("notes", slug, locale);
  if (!entry) notFound();

  const nav = await getTranslations("Nav");
  const path = `/notes/${slug}`;

  return (
    <div className="container-page">
      <JsonLd
        data={buildGraph([
          buildArticle(entry.meta, path, locale),
          buildBreadcrumbs(
            [
              { name: nav("home"), path: "/" },
              { name: nav("notes"), path: "/notes" },
              { name: entry.meta.title, path },
            ],
            locale,
          ),
        ])}
      />
      <div className="pt-10 pb-24 sm:pt-18">
        <main id="contenu" tabIndex={-1} className="outline-none">
          <Article meta={entry.meta}>
            <MdxContent source={entry.body} />
          </Article>
        </main>
      </div>
    </div>
  );
}
