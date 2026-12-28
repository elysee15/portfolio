import { getLocale, getTranslations } from "next-intl/server";

import { TextLink } from "@/components/ui/text-link";
import { homeSelection, projects } from "@/data/projects";
import { getSlugs } from "@/server/content-loader";
import { buildProjectRows, selectProjects } from "../models/groups";
import { getProjectsWithPreview } from "../server/preview";
import { ProjectList } from "./project-list";

/** Home « Projets » section: the selected projects, then the way to all of them. */
export async function Projects() {
  const t = await getTranslations("Projects");
  const locale = await getLocale();
  const caseStudies = await getSlugs("projets");
  const selection = selectProjects(projects, homeSelection);

  return (
    <section id="projets" aria-labelledby="h-proj" className="flex scroll-mt-8 flex-col">
      <h2 id="h-proj" className="text-heading border-border-token border-b pb-1.5">
        {t("title")}
      </h2>

      <ProjectList
        entries={buildProjectRows(selection, { locale, caseStudies })}
        withPreview={getProjectsWithPreview(selection)}
      />

      <p className="mt-4">
        <TextLink href="/projets" className="group text-meta inline-flex items-center gap-2">
          {t("allLink")}
          <span
            aria-hidden
            className="icon-[arrow-right] duration-base ease-out size-4 shrink-0 transition-transform group-hover:translate-x-1"
          />
        </TextLink>
      </p>
    </section>
  );
}
