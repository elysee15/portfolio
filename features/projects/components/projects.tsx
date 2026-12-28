import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";

import { homeSelection, projects } from "@/data/projects";
import { getSlugs } from "@/server/content-loader";
import { buildProjectRows, selectProjects } from "../models/groups";
import { getProjectsWithPreview } from "../server/preview";
import { ProjectList } from "./project-list";

/** Home « Projets » section: the selected projects, then the way to all of them. */
export async function Projects() {
  const t = await getTranslations("Projects");
  const locale = await getLocale();
  const selection = selectProjects(projects, homeSelection);

  return (
    <section id="projets" aria-labelledby="h-proj" className="flex scroll-mt-8 flex-col">
      <h2 id="h-proj" className="text-heading border-border-token border-b pb-1.5">
        {t("title")}
      </h2>

      <ProjectList
        entries={buildProjectRows(selection, { locale, caseStudies: await getSlugs("projets") })}
        withPreview={getProjectsWithPreview(selection)}
      />

      <p className="mt-4">
        <Link
          href="/projets"
          className="decoration-subtle hover:decoration-fg duration-fast ease-out group text-meta inline-flex items-center gap-2 underline decoration-1 underline-offset-[3px] transition-[text-decoration-color,text-underline-offset] hover:underline-offset-4"
        >
          {t("allLink")}
          <span
            aria-hidden
            className="icon-[arrow-right] duration-base ease-out size-4 shrink-0 transition-transform group-hover:translate-x-1"
          />
        </Link>
      </p>
    </section>
  );
}
