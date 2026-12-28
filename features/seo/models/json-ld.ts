/**
 * schema.org graphs, as plain serializable objects.
 *
 * Builders only — nothing here renders. `features/seo/components/json-ld.tsx` is what
 * puts the result in the document, so this file stays free of React and can be
 * unit-tested as data.
 *
 * `@id` values are URLs with a fragment so the nodes can reference each other:
 * one `Person` is declared once and every article points back at it as its
 * author, instead of repeating the identity on each page.
 */

import { contact } from "@/data/contact";
import { profile } from "@/data/profile";
import type { Locale } from "@/i18n/routing";
import type { EntryMeta } from "@/models/content/types";

import { siteName } from "./metadata";
import { absoluteUrl, pageUrl, siteUrl } from "./site";

/** A schema.org node. Loose on purpose: the vocabulary is open-ended. */
export type JsonLdNode = Record<string, unknown>;

const personId = `${siteUrl}/#person`;

/** One site node per language: its name is shared, its address and description are not. */
function websiteId(locale: Locale): string {
  return `${pageUrl("/", locale)}#website`;
}

/** The author node. Everything else references it by `@id`. */
export function buildPerson(locale: Locale): JsonLdNode {
  return {
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    url: pageUrl("/", locale),
    jobTitle: profile.role[locale],
    email: `mailto:${contact.email}`,
    image: profile.portrait ? absoluteUrl(profile.portrait.src) : undefined,
    address: {
      "@type": "PostalAddress",
      addressLocality: contact.city,
      addressCountry: "CI",
    },
    sameAs: [contact.github, contact.linkedin],
  };
}

/** The site node, carrying the Person as its publisher. */
export function buildWebSite(locale: Locale, description: string): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": websiteId(locale),
    url: pageUrl("/", locale),
    name: siteName,
    description,
    inLanguage: locale,
    publisher: { "@id": personId },
  };
}

/**
 * An entry of any collection. `blog` is a `BlogPosting`, the rest are
 * `Article`s — a case study is not a blog post and shouldn't claim to be.
 *
 * `locale` is the language of the page, `meta.locale` the one the entry is written
 * in: they differ when the translation is missing.
 */
export function buildArticle(meta: EntryMeta, path: string, locale: Locale): JsonLdNode {
  const url = pageUrl(path, locale);

  return {
    "@type": meta.collection === "blog" ? "BlogPosting" : "Article",
    "@id": `${url}#article`,
    headline: meta.title,
    description: meta.description || undefined,
    datePublished: meta.date,
    dateModified: meta.date,
    inLanguage: meta.locale,
    keywords: meta.tags.length > 0 ? [...meta.tags] : undefined,
    timeRequired: `PT${Math.max(1, Math.round(meta.readingMinutes))}M`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@id": personId },
    publisher: { "@id": personId },
    isPartOf: { "@id": websiteId(locale) },
  };
}

export interface Crumb {
  name: string;
  /** Without the language prefix. */
  path: string;
}

/** Breadcrumbs for a detail page — `Accueil › Blog › Titre`. */
export function buildBreadcrumbs(crumbs: readonly Crumb[], locale: Locale): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: pageUrl(crumb.path, locale),
    })),
  };
}

/** Wraps nodes into the single `@graph` document a page embeds. */
export function buildGraph(nodes: readonly JsonLdNode[]): JsonLdNode {
  return { "@context": "https://schema.org", "@graph": nodes };
}
