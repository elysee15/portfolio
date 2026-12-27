import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { TextLink } from "@/components/ui/text-link";
import type { Locale } from "@/i18n/routing";
import { labGroups, labIntro, labPersonal } from "@/data/lab";
import { projects } from "@/data/projects";
import { getSlugs } from "@/server/content-loader";
import {
  buildProjectGroups,
  type ProjectRowData,
  type ProjectsDictionary,
} from "@/features/projects/models/groups";
import { buildPageMetadata } from "@/features/seo/models/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Lab");
  const locale = (await getLocale()) as Locale;
  return buildPageMetadata({
    title: t("title"),
    description: labIntro[locale],
    path: "/lab",
    locale,
  });
}

/**
 * Everything built outside the job. Server Component, zero JS: the rows are
 * links and the dimming is `:has(:hover)`, as on the home board.
 */
export default async function LabPage() {
  const t = await getTranslations("Lab");
  const p = await getTranslations("Projects");
  const locale = (await getLocale()) as Locale;
  const caseStudies = await getSlugs("projets");

  const words: ProjectsDictionary = {
    allProjects: p("allProjects"),
    company: p("company"),
    personal: p("personal"),
    filterLabel: p("filterLabel"),
    labLink: p("labLink"),
  };

  const personal =
    buildProjectGroups(projects, {
      locale,
      words,
      caseStudies,
    }).find((group) => group.id === "personnel")?.entries ?? [];

  const sections: { id: string; title: string; desc?: string; entries: readonly RowEntry[] }[] = [
    { id: "perso", title: labPersonal.title[locale], entries: personal },
    ...labGroups.map((group) => ({
      id: group.id,
      title: group.title[locale],
      desc: group.desc[locale],
      entries: group.items.map((item) => ({
        ...item,
        slug: item.id,
        desc: item.desc[locale],
        descLang: locale,
      })),
    })),
  ].filter((section) => section.entries.length > 0);

  return (
    <div className="container-page">
      <div className="pt-10 pb-24 sm:pt-18">
        <main id="contenu" tabIndex={-1} className="flex flex-col gap-14 outline-none">
          <header className="flex flex-col gap-3">
            <h1 className="text-display">{t("title")}</h1>
            <p>{labIntro[locale]}</p>

            {sections.length > 1 ? (
              <nav
                aria-label={t("toc")}
                className="text-meta mt-1 flex flex-wrap gap-x-5 gap-y-1.5"
              >
                {sections.map((section) => (
                  <TextLink
                    key={section.id}
                    href={`#lab-${section.id}`}
                    className="text-muted-foreground hover:text-foreground -my-2.5 py-2.5"
                  >
                    {section.title}
                  </TextLink>
                ))}
              </nav>
            ) : null}
          </header>

          {sections.map((section) => (
            <section
              key={section.id}
              id={`lab-${section.id}`}
              aria-labelledby={`h-lab-${section.id}`}
              className="flex scroll-mt-8 flex-col gap-4"
            >
              <div className="flex flex-col gap-1.5">
                <h2 id={`h-lab-${section.id}`} className="text-h2">
                  {section.title}
                </h2>
                {section.desc ? <p className="text-muted-foreground">{section.desc}</p> : null}
              </div>

              {/* Same affordance as the home board: the list dims around the row
                  under the pointer, in CSS only. */}
              <ul className="border-border-token list-none border-b p-0 pointer-fine:has-[a:hover]:[&>li:not(:hover)]:opacity-50 has-[a:focus-visible]:[&>li:not(:focus-within)]:opacity-50">
                {section.entries.map((entry) => (
                  <li
                    key={entry.slug}
                    className="border-border-token border-t transition-opacity duration-base ease-out"
                  >
                    <Row entry={entry} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </main>
      </div>
    </div>
  );
}

type RowEntry = Omit<ProjectRowData, "external">;

function Row({ entry }: { entry: RowEntry }) {
  return (
    <div className="relative grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-0.5 py-3">
      <span className="flex min-w-0 flex-col items-start gap-0.5">
        {entry.href ? (
          // The overlay makes the whole row the link's target.
          <TextLink href={entry.href} className="after:absolute after:inset-0">
            {entry.name}
          </TextLink>
        ) : (
          <span>{entry.name}</span>
        )}
        <span lang={entry.descLang} className="text-meta text-muted-foreground">
          {entry.desc}
        </span>
      </span>
      <span className="text-meta text-muted-foreground">{entry.meta}</span>
    </div>
  );
}
