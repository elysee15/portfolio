"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { UNDERLINE } from "@/components/ui/text-link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { ProjectGroup, ProjectsDictionary } from "../models/groups";
import { ProjectList } from "./project-list";

interface ProjectBoardProps {
  groups: readonly ProjectGroup[];
  /** Slugs whose live site publishes an og:image — resolved on the server. */
  withPreview: readonly string[];
  words: ProjectsDictionary;
  link: { href: string; label: string };
}

/** The tab is in the URL, so a filtered list can be linked and reloaded. */
const PARAM = "filtre";

/** Rows shown before « Afficher plus ». */
const SHOWN = 6;

export function ProjectBoard({ groups, withPreview, words, link }: ProjectBoardProps) {
  const pathname = usePathname();
  const params = useSearchParams();

  // The URL still carries the filter — `?filtre=personnel` renders the same
  // board whether it was clicked, shared or reloaded — but it is written, not
  // read back: every row of every tab is already in `groups`, so a click only
  // has to swap a panel. An unknown value falls back to the first tab rather
  // than showing an empty panel.
  const [clicked, setClicked] = useState<string | null>(null);
  const requested = clicked ?? params.get(PARAM);
  const value = groups.find((group) => group.id === requested)?.id ?? groups[0]?.id;

  const t = useTranslations("Projects");
  const [expanded, setExpanded] = useState(false);

  function select(next: string) {
    setClicked(next);

    const query = new URLSearchParams(params);
    query.set(PARAM, next);
    // `history.replaceState`, not `router.replace`: the router would refetch
    // the whole RSC payload for a panel that is already mounted, and the tab
    // would only swap once that round trip lands. A filter is not a page, so
    // `replace` and not `push` — and nothing scrolls.
    window.history.replaceState(null, "", `${pathname}?${query}`);
  }

  return (
    <Tabs value={value} onValueChange={(next) => select(String(next))}>
      <div className="border-border-token flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b">
        <h2 id="h-proj" className="text-heading pb-1.5">
          {words.title}
        </h2>

        <TabsList variant="bare" activateOnFocus aria-label={words.filterLabel}>
          {groups.map((group) => (
            <TabsTrigger key={group.id} value={group.id}>
              {group.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      {groups.map((group) => (
        <TabsContent key={group.id} value={group.id}>
          <ProjectList
            entries={expanded ? group.entries : group.entries.slice(0, SHOWN)}
            withPreview={withPreview}
          />

          {group.entries.length > SHOWN ? (
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded(!expanded)}
              className={`${UNDERLINE} text-meta -my-2.5 self-start py-2.5`}
            >
              {t(expanded ? "showLess" : "showMore")}
            </button>
          ) : null}
        </TabsContent>
      ))}

      <p>
        <Link
          href={link.href}
          className="decoration-subtle hover:decoration-fg duration-fast ease-out group text-meta inline-flex items-center gap-2 underline decoration-1 underline-offset-[3px] transition-[text-decoration-color,text-underline-offset] hover:underline-offset-4"
        >
          {link.label}
          <span
            aria-hidden
            className="icon-[arrow-right] duration-base ease-out size-4 shrink-0 transition-transform group-hover:translate-x-1"
          />
        </Link>
      </p>
    </Tabs>
  );
}
