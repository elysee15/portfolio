import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";

import { projects } from "@/data/projects";
import { ProjectSections } from "@/features/projects/components/project-sections";
import { buildProjectGroups } from "@/features/projects/models/groups";
import { getProjectsWithPreview } from "@/features/projects/server/preview";
import { buildPageMetadata } from "@/features/seo/models/metadata";
import { getSlugs } from "@/server/content-loader";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Projets");
  const locale = await getLocale();
  return buildPageMetadata({
    title: t("title"),
    description: t("description"),
    path: "/projets",
    locale,
  });
}

export default async function ProjetsIndexPage() {
  const t = await getTranslations("Projets");
  const labels = await getTranslations("Projects");
  const locale = await getLocale();

  const groups = buildProjectGroups(projects, {
    locale,
    words: { company: labels("company"), personal: labels("personal") },
    caseStudies: await getSlugs("projets"),
  });

  return (
    <div className="container-page">
      <div className="pt-10 pb-24 sm:pt-18">
        <main id="contenu" tabIndex={-1} className="flex flex-col gap-14 outline-none">
          <h1 className="text-display">{t("title")}</h1>
          <ProjectSections groups={groups} withPreview={getProjectsWithPreview(projects)} />
        </main>
      </div>
    </div>
  );
}
