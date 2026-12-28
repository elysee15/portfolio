import type { Locale } from "@/i18n/routing";
import type { ProjectEntry, ProjectKind } from "@/data/projects";

/** The board's own labels, translated by the caller. */
export interface ProjectsDictionary {
  title: string;
  company: string;
  personal: string;
  filterLabel: string;
  allLink: string;
}

/**
 * One row of the board, already localized and already resolved to a link. The
 * client island receives only this — plain strings, nothing to derive and no
 * locale lookup to repeat in the browser.
 */
export interface ProjectRowData {
  slug: string;
  name: string;
  /** Company for a company project, year for a personal one. */
  meta?: string;
  desc: string;
  /** Where the row points, when it points anywhere. */
  href?: string;
  /** A live product opens in a new tab; a case study is a `next/link`. */
  external: boolean;
}

/** One tab of the home board, one section of `/projets`: its label, its rows. */
export interface ProjectGroup {
  id: ProjectKind;
  label: string;
  entries: readonly ProjectRowData[];
}

export interface GroupOptions {
  locale: Locale;
  /** Group labels, already translated — `buildProjectGroups` never looks one up. */
  words: Pick<ProjectsDictionary, "company" | "personal">;
  /**
   * Slugs that have an MDX case study under `content/projets/`. A row
   * points at `/projets/<slug>` only when its page exists — the rest fall back
   * to the live product, and a project with neither stays plain text rather
   * than promising a 404.
   */
  caseStudies: readonly string[];
}

/** Group order on the page — `projects` itself stays a flat, editable list. */
const ORDER: readonly ProjectKind[] = ["entreprise", "personnel"];

function labelOf(kind: ProjectKind, words: GroupOptions["words"]): string {
  return kind === "entreprise" ? words.company : words.personal;
}

/** Company projects are placed by employer, personal ones by year. */
export function metaOf(entry: ProjectEntry): string | undefined {
  return entry.kind === "entreprise" ? entry.company : entry.year;
}

/**
 * Splits the flat project list by kind. Empty groups are dropped: a title with
 * no rows would advertise a hole rather than fill one.
 */
export function buildProjectGroups(
  entries: readonly ProjectEntry[],
  { locale, words, caseStudies }: GroupOptions,
): readonly ProjectGroup[] {
  const written = new Set(caseStudies);

  return ORDER.map((kind) => {
    const matching = entries
      .filter((entry) => entry.kind === kind)
      .map((entry) => toRow(entry, locale, written));

    return {
      id: kind,
      label: labelOf(kind, words),
      entries: matching,
    };
  }).filter((group) => group.entries.length > 0);
}

function toRow(entry: ProjectEntry, locale: Locale, written: ReadonlySet<string>): ProjectRowData {
  const caseStudy = written.has(entry.slug);

  return {
    slug: entry.slug,
    name: entry.name,
    meta: metaOf(entry),
    desc: entry.desc[locale],
    href: caseStudy ? `/projets/${entry.slug}` : entry.href,
    external: !caseStudy && Boolean(entry.href),
  };
}
