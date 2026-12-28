import type { ProjectGroup } from "../models/groups";
import { ProjectList } from "./project-list";

interface ProjectSectionsProps {
  groups: readonly ProjectGroup[];
  withPreview: readonly string[];
}

/** The body of `/projets`: one titled section per group, every row visible. */
export function ProjectSections({ groups, withPreview }: ProjectSectionsProps) {
  return groups.map((group) => (
    <section key={group.id} aria-labelledby={`h-${group.id}`} className="flex flex-col">
      <h2 id={`h-${group.id}`} className="text-heading border-border-token border-b pb-1.5">
        {group.label}
      </h2>
      <ProjectList
        entries={group.entries}
        // Each list warms its own previews, not the other section's.
        withPreview={withPreview.filter((slug) => group.entries.some((row) => row.slug === slug))}
      />
    </section>
  ));
}
