/**
 * The SEO layer is pure functions over data, so it is tested as data: what a
 * crawler reads is a string, and a wrong string is invisible in a browser.
 *
 * `features/seo/models/site.ts` resolves the origin once at module load, so every case
 * that changes the environment re-imports it through `vi.resetModules()`.
 */

import { afterEach, describe, expect, it, vi } from "vitest";

import {
  buildArticle,
  buildBreadcrumbs,
  buildGraph,
  buildWebSite,
} from "@/features/seo/models/json-ld";
import { buildPageMetadata } from "@/features/seo/models/metadata";
import { ogImage } from "@/features/seo/models/og-url";
import { buildSitemap } from "@/features/seo/models/sitemap";
import type { EntryMeta } from "@/models/content/types";
import type { Metadata } from "next";

const ORIGIN = "https://example.com";

/**
 * `Metadata["twitter"]` is a union whose base member carries no `card`, so the
 * property is only reachable through the members that declare one.
 */
type CardedTwitter = Extract<NonNullable<Metadata["twitter"]>, { card: unknown }>;

function twitterCard(metadata: Metadata): CardedTwitter["card"] | undefined {
  return (metadata.twitter as CardedTwitter | null | undefined)?.card;
}

/** Re-imports `site.ts` with the environment the caller set up. */
async function importSite(env: Record<string, string | undefined>) {
  vi.resetModules();
  for (const [key, value] of Object.entries(env)) {
    if (value === undefined) vi.stubEnv(key, "");
    else vi.stubEnv(key, value);
  }
  return import("@/features/seo/models/site");
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("siteUrl", () => {
  it("prefers NEXT_PUBLIC_SITE_URL and drops its trailing slash", async () => {
    const { siteUrl } = await importSite({
      NEXT_PUBLIC_SITE_URL: `${ORIGIN}/`,
    });
    expect(siteUrl).toBe(ORIGIN);
  });

  it("falls back to the Vercel production host rather than the preview one", async () => {
    const { siteUrl } = await importSite({
      NEXT_PUBLIC_SITE_URL: undefined,
      VERCEL_PROJECT_PRODUCTION_URL: "example.com",
    });
    expect(siteUrl).toBe(ORIGIN);
  });

  it("never guesses a domain when nothing is configured", async () => {
    const { siteUrl } = await importSite({
      NEXT_PUBLIC_SITE_URL: undefined,
      VERCEL_PROJECT_PRODUCTION_URL: undefined,
    });
    expect(siteUrl).toBe("http://localhost:3000");
  });
});

describe("absoluteUrl", () => {
  it("gives one spelling per path", async () => {
    const { absoluteUrl } = await importSite({ NEXT_PUBLIC_SITE_URL: ORIGIN });

    expect(absoluteUrl("/")).toBe(`${ORIGIN}/`);
    expect(absoluteUrl("/blog")).toBe(`${ORIGIN}/blog`);
    expect(absoluteUrl("blog/")).toBe(`${ORIGIN}/blog`);
    expect(absoluteUrl("/blog/mon-article")).toBe(`${ORIGIN}/blog/mon-article`);
  });
});

describe("pageUrl", () => {
  it("prefixes English only", async () => {
    const { pageUrl } = await importSite({ NEXT_PUBLIC_SITE_URL: ORIGIN });

    expect(pageUrl("/", "fr")).toBe(`${ORIGIN}/`);
    expect(pageUrl("/", "en")).toBe(`${ORIGIN}/en`);
    expect(pageUrl("/blog/mon-article", "fr")).toBe(`${ORIGIN}/blog/mon-article`);
    expect(pageUrl("/blog/mon-article", "en")).toBe(`${ORIGIN}/en/blog/mon-article`);
  });
});

describe("ogImage", () => {
  it("points at the dotted path the locale proxy skips", () => {
    const { url } = ogImage({ locale: "fr", alt: "Elysée Bleu" });
    expect(url.startsWith("/og.png?")).toBe(true);
  });

  it("names a collection and a slug, never free text", () => {
    const { url } = ogImage({
      locale: "en",
      collection: "blog",
      slug: "mon-article",
      alt: "Mon article",
    });

    const query = new URLSearchParams(url.split("?")[1]);
    expect(query.get("l")).toBe("en");
    expect(query.get("c")).toBe("blog");
    expect(query.get("s")).toBe("mon-article");
    expect([...query.keys()].sort()).toEqual(["c", "l", "s"]);
  });
});

const meta: EntryMeta<"blog"> = {
  collection: "blog",
  slug: "mon-article",
  locale: "fr",
  fallbackFrom: null,
  filePath: "content/fr/blog/mon-article.mdx",
  title: "Mon article",
  description: "Une description.",
  date: "2026-03-14",
  tags: ["next"],
  draft: false,
  readingMinutes: 4,
};

describe("buildPageMetadata", () => {
  it("keeps the canonical, og:url and og:image in agreement", () => {
    const metadata = buildPageMetadata({
      title: meta.title,
      description: meta.description,
      path: "/blog/mon-article",
      locale: "fr",
      type: "article",
      publishedTime: meta.date,
      tags: meta.tags,
    });

    expect(metadata.alternates?.canonical).toBe(metadata.openGraph?.url);
    expect(metadata.openGraph?.locale).toBe("fr_FR");
    // A route that defines openGraph replaces the layout's, images included —
    // so a page without an explicit card still has to carry one.
    expect(metadata.openGraph?.images).toHaveLength(1);
    expect(twitterCard(metadata)).toBe("summary_large_image");
  });

  it("states the address of the page's language", () => {
    const metadata = buildPageMetadata({ title: "Projects", path: "/projets", locale: "en" });

    expect(metadata.alternates?.canonical).toMatch(/\/en\/projets$/);
    expect(metadata.openGraph?.url).toBe(metadata.alternates?.canonical);
    expect(metadata.robots).toBeUndefined();
  });

  it.each(["fr", "en"] as const)(
    "declares both versions of a translated page, from %s",
    (locale) => {
      const metadata = buildPageMetadata({ title: "Projets", path: "/projets", locale });

      expect(metadata.alternates?.languages).toEqual({
        fr: "http://localhost:3000/projets",
        en: "http://localhost:3000/en/projets",
        "x-default": "http://localhost:3000/projets",
      });
    },
  );

  it("declares no translation for an untranslated entry, and keeps its English page out of the index", () => {
    const [french, english] = (["fr", "en"] as const).map((locale) =>
      buildPageMetadata({
        title: meta.title,
        path: "/blog/mon-article",
        locale,
        writtenIn: ["fr"],
      }),
    );

    expect(french.alternates?.languages).toBeUndefined();
    expect(french.robots).toBeUndefined();
    expect(english.alternates?.languages).toBeUndefined();
    expect(english.robots).toMatchObject({ index: false });
  });

  it("carries a cover through instead of the generated card", () => {
    const cover = {
      url: "/covers/paynah.png",
      alt: "Console PAYNAH",
      width: 1600,
      height: 900,
    };

    const metadata = buildPageMetadata({
      title: "PAYNAH Console",
      path: "/projets/paynah-console",
      locale: "fr",
      images: [cover],
    });

    expect(metadata.openGraph?.images).toEqual([cover]);
  });
});

describe("buildSitemap", () => {
  const sitemap = buildSitemap([
    { meta, writtenIn: ["fr"] },
    { meta: { ...meta, slug: "traduit" }, writtenIn: ["fr", "en"] },
  ]);
  const find = (path: string) => sitemap.find(({ url }) => url === `http://localhost:3000${path}`);

  it("lists both addresses of a translated entry, each with its alternates", () => {
    const languages = {
      fr: "http://localhost:3000/blog/traduit",
      en: "http://localhost:3000/en/blog/traduit",
      "x-default": "http://localhost:3000/blog/traduit",
    };

    expect(find("/blog/traduit")?.alternates?.languages).toEqual(languages);
    expect(find("/en/blog/traduit")?.alternates?.languages).toEqual(languages);
  });

  it("lists an untranslated entry in French only, without alternates", () => {
    expect(find("/blog/mon-article")).toBeDefined();
    expect(find("/blog/mon-article")?.alternates).toBeUndefined();
    expect(find("/en/blog/mon-article")).toBeUndefined();
  });

  it("lists the other pages in both languages", () => {
    for (const path of ["/", "/en", "/projets", "/en/projets", "/cv", "/en/cv"]) {
      expect(find(path)?.alternates?.languages, path).toHaveProperty("x-default");
    }
  });

  it("no longer lists the Notes page", () => {
    expect(sitemap.filter(({ url }) => url.includes("/notes"))).toEqual([]);
  });

  it("dates an index page from its newest entry", () => {
    expect(find("/en/blog")?.lastModified).toBe(meta.date);
  });
});

describe("json-ld", () => {
  it("makes an écrit a BlogPosting and a case study an Article", () => {
    expect(buildArticle(meta, "/blog/mon-article", "fr")["@type"]).toBe("BlogPosting");
    expect(
      buildArticle({ ...meta, collection: "projets" } as EntryMeta, "/projets/x", "fr")["@type"],
    ).toBe("Article");
  });

  it("references the author by @id rather than restating it", () => {
    const article = buildArticle(meta, "/blog/mon-article", "fr");
    expect(article.author).toEqual(article.publisher);
    expect(article.author).toHaveProperty("@id");
  });

  it("numbers breadcrumbs from one, in order", () => {
    const crumbs = buildBreadcrumbs(
      [
        { name: "Accueil", path: "/" },
        { name: "Écrits", path: "/blog" },
      ],
      "fr",
    );

    const items = crumbs.itemListElement as { position: number }[];
    expect(items.map((item) => item.position)).toEqual([1, 2]);
  });

  it("uses the addresses of the page's language, and the language of the text", () => {
    const article = buildArticle(meta, "/blog/mon-article", "en");
    const site = buildWebSite("en", "Description.");
    const [home, blog] = buildBreadcrumbs(
      [
        { name: "Home", path: "/" },
        { name: "Writing", path: "/blog" },
      ],
      "en",
    ).itemListElement as { item: string }[];

    expect(article["@id"]).toMatch(/\/en\/blog\/mon-article#article$/);
    expect(article.inLanguage).toBe("fr");
    expect(article.isPartOf).toEqual({ "@id": site["@id"] });
    expect(site.url).toMatch(/\/en$/);
    expect(home.item).toMatch(/\/en$/);
    expect(blog.item).toMatch(/\/en\/blog$/);
  });

  it("drops undefined members when serialized", () => {
    const graph = buildGraph([
      buildArticle({ ...meta, description: undefined, tags: [] }, "/blog/x", "fr"),
    ]);
    expect(JSON.stringify(graph)).not.toContain("keywords");
    expect(JSON.stringify(graph)).not.toContain("description");
    expect(JSON.parse(JSON.stringify(graph))["@context"]).toBe("https://schema.org");
  });
});
