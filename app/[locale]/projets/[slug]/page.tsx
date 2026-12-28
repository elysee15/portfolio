import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale, getTranslations } from "next-intl/server";

import { CaseStudy } from "@/features/content/components/case-study";
import { MdxContent } from "@/features/content/components/mdx-content";
import { JsonLd } from "@/features/seo/components/json-ld";
import { getEntry, getEntryLocales, getSlugs } from "@/server/content-loader";
import { buildArticle, buildBreadcrumbs, buildGraph } from "@/features/seo/models/json-ld";
import { buildPageMetadata } from "@/features/seo/models/metadata";
import { ogImage } from "@/features/seo/models/og-url";

export async function generateStaticParams() {
  const slugs = await getSlugs("projets");
  // `cacheComponents` rejects an empty list. The placeholder is no valid slug, so it 404s.
  return slugs.length > 0 ? slugs.map((slug) => ({ slug })) : [{ slug: "__placeholder__" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projets/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const locale = await getLocale();
  const entry = await getEntry("projets", slug, locale);
  if (!entry) return {};

  const { cover, title, description, date, tags } = entry.meta;

  return buildPageMetadata({
    title,
    description,
    path: `/projets/${slug}`,
    locale,
    writtenIn: await getEntryLocales("projets", slug),
    type: "article",
    publishedTime: date,
    tags,
    // A real cover beats the generated card.
    images: [
      cover
        ? {
            url: cover.src,
            alt: cover.alt,
            width: cover.width,
            height: cover.height,
          }
        : ogImage({ locale, collection: "projets", slug, alt: title }),
    ],
  });
}

export default async function ProjetPage({ params }: PageProps<"/[locale]/projets/[slug]">) {
  const { slug } = await params;
  const locale = await getLocale();
  const entry = await getEntry("projets", slug, locale);
  if (!entry) notFound();

  const nav = await getTranslations("Nav");
  const path = `/projets/${slug}`;

  return (
    <div className="container-page">
      <JsonLd
        data={buildGraph([
          buildArticle(entry.meta, path, locale),
          buildBreadcrumbs(
            [
              { name: nav("home"), path: "/" },
              { name: nav("projets"), path: "/projets" },
              { name: entry.meta.title, path },
            ],
            locale,
          ),
        ])}
      />
      <div className="pt-10 pb-24 sm:pt-18">
        <main id="contenu" tabIndex={-1} className="outline-none">
          <CaseStudy meta={entry.meta}>
            <MdxContent source={entry.body} />
          </CaseStudy>
        </main>
      </div>
    </div>
  );
}
