import { getLocale, getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { ProjectBoard } from "./project-board";
import type { Locale } from "@/i18n/routing";
import { projects } from "@/data/projects";
import { getSlugs } from "@/server/content-loader";
import { buildProjectGroups, type ProjectsDictionary } from "../models/groups";
import { getProjectsWithPreview } from "../server/preview";

export async function Projects() {
  const t = await getTranslations("Projects");
  const locale = (await getLocale()) as Locale;

  // Resolved here so the island gets plain strings — it never looks a label up.
  const words: ProjectsDictionary = {
    title: t("title"),
    company: t("company"),
    personal: t("personal"),
    filterLabel: t("filterLabel"),
    allLink: t("allLink"),
  };

  const groups = buildProjectGroups(projects, {
    locale,
    words,
    caseStudies: await getSlugs("projets"),
  });

  return (
    <section id="projets" aria-labelledby="h-proj">
      <Suspense fallback={null}>
        <ProjectBoard
          groups={groups}
          withPreview={getProjectsWithPreview(projects)}
          words={words}
          link={{ href: "/projets", label: words.allLink }}
        />
      </Suspense>
    </section>
  );
}
