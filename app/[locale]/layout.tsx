import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

import "../globals.css";
import { MotionProvider } from "@/features/shell/components/motion-provider";
import { SiteFooter } from "@/features/shell/components/site-footer";
import { SiteHeader } from "@/features/shell/components/site-header";
import { ThemeProvider } from "@/features/shell/components/theme-provider";
import { JsonLd } from "@/features/seo/components/json-ld";
import { profile } from "@/data/profile";
import { isLocale, routing } from "@/i18n/routing";
import { getEntries } from "@/server/content-loader";
import { fontVariables } from "@/lib/fonts";
import { buildPaletteEntries } from "@/features/shell/models/palette-entries";
import { buildGraph, buildPerson, buildWebSite } from "@/features/seo/models/json-ld";
import { ogImage } from "@/features/seo/models/og-url";
import { languageAlternates, pageUrl, siteOrigin } from "@/features/seo/models/site";

/**
 * Both locales are prerendered: the proxy rewrites `/projets` to `/fr/projets`,
 * and `/en/projets` is served as is (see `i18n/routing.ts`).
 */
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/**
 * Site-wide defaults. Every route inherits them and overrides what it owns.
 *
 * `metadataBase` is what makes a relative `opengraph-image` resolve to an
 * absolute URL — without it Next emits a relative `og:image`, which no social
 * crawler follows. `title.template` means a page only ever states its own
 * title; the suffix is appended here, and `/` opts out with `title.default`.
 */
export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale: requested } = await params;
  const locale = isLocale(requested) ? requested : routing.defaultLocale;
  const t = await getTranslations("Site");
  const title = t("title");
  const card = ogImage({ locale, alt: `${title} — ${profile.role[locale]}` });

  return {
    metadataBase: siteOrigin(),
    title: { default: title, template: `%s — ${title}` },
    description: t("description"),
    applicationName: title,
    authors: [{ name: profile.name, url: pageUrl("/", locale) }],
    creator: profile.name,
    publisher: profile.name,
    alternates: {
      canonical: pageUrl("/", locale),
      languages: languageAlternates("/", routing.locales),
    },
    openGraph: {
      type: "website",
      url: pageUrl("/", locale),
      siteName: title,
      title,
      description: t("description"),
      locale: locale === "en" ? "en_US" : "fr_FR",
      images: [card],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: t("description"),
      images: [card.url],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    formatDetection: { telephone: false, address: false },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  // `[locale]` catches every unknown top-level path, so an invalid value is a
  // 404 rather than a silent fallback.
  if (!isLocale(locale)) notFound();

  const [nav, palette, site] = await Promise.all([
    getTranslations("Nav"),
    getTranslations("Palette"),
    getTranslations("Site"),
  ]);

  const [blog, notes, projets] = await Promise.all([
    getEntries("blog", locale),
    getEntries("notes", locale),
    getEntries("projets", locale),
  ]);

  const paletteEntries = buildPaletteEntries(
    { blog, notes, projets },
    {
      groups: {
        sections: palette("group.sections"),
        pages: palette("group.pages"),
        projets: palette("group.projets"),
        notes: palette("group.notes"),
        blog: palette("group.blog"),
      },
      sections: {
        bio: palette("section.bio"),
        experience: palette("section.experience"),
        activite: palette("section.activite"),
        projets: palette("section.projets"),
      },
      // Route names come from `Nav`, so the palette and the header can't drift.
      pages: {
        home: nav("home"),
        projets: nav("projets"),
        blog: nav("blog"),
        notes: nav("notes"),
        contact: nav("contact"),
        cv: nav("cv"),
      },
    },
  );

  return (
    <html lang={locale} suppressHydrationWarning className={`${fontVariables} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {/* Declared once for the whole site: every article's JSON-LD points
            back at these two nodes by `@id` instead of restating them. */}
        <JsonLd
          data={buildGraph([buildPerson(locale), buildWebSite(locale, site("description"))])}
        />
        <NextIntlClientProvider>
          <ThemeProvider>
            <a
              href="#contenu"
              data-noprint
              className="text-meta bg-background sr-only rounded-sm border px-3 py-2 focus-visible:not-sr-only focus-visible:absolute focus-visible:top-4 focus-visible:left-4 focus-visible:z-60"
            >
              {nav("skipLink")}
            </a>
            <div className="layout-shell">
              <SiteHeader />
              <div>
                <MotionProvider>{children}</MotionProvider>
                <SiteFooter paletteEntries={paletteEntries} />
              </div>
            </div>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
