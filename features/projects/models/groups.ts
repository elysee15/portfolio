import type { Locale } from "@/i18n/routing";
import type { ProjectEntry, ProjectKind } from "@/data/projects";

/** The group labels, translated by the caller. */
export interface ProjectsDictionary {
  company: string;
  personal: string;
}

/**
 * One project row, already localized and already resolved to a link. The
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
  /** A live product opens in a new tab; a case study is an internal link. */
  external: boolean;
}

/** One section of `/projets`: its label, its rows. */
export interface ProjectGroup {
  id: ProjectKind;
  label: string;
  entries: readonly ProjectRowData[];
}

export interface RowOptions {
  locale: Locale;
  /**
   * Slugs that have an MDX case study under `content/projets/`. A row
   * points at `/projets/<slug>` only when its page exists — the rest fall back
   * to the live product, and a project with neither stays plain text rather
   * than promising a 404.
   */
  caseStudies: readonly string[];
}

export interface GroupOptions extends RowOptions {
  /** Group labels, already translated — `buildProjectGroups` never looks one up. */
  words: ProjectsDictionary;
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

/** The projects named by `slugs`, in that order. An unknown slug throws: a gap would go unseen. */
export function selectProjects(
  entries: readonly ProjectEntry[],
  slugs: readonly string[],
): readonly ProjectEntry[] {
  return slugs.map((slug) => {
    const entry = entries.find((project) => project.slug === slug);
    if (!entry) throw new Error(`Selected project "${slug}" is missing from the project data.`);
    return entry;
  });
}

export function buildProjectRows(
  entries: readonly ProjectEntry[],
  { locale, caseStudies }: RowOptions,
): readonly ProjectRowData[] {
  const written = new Set(caseStudies);
  return entries.map((entry) => toRow(entry, locale, written));
}

/**
 * Splits the flat project list by kind. Empty groups are dropped: a title with
 * no rows would advertise a hole rather than fill one.
 */
export function buildProjectGroups(
  entries: readonly ProjectEntry[],
  { words, ...options }: GroupOptions,
): readonly ProjectGroup[] {
  return ORDER.map((kind) => ({
    id: kind,
    label: labelOf(kind, words),
    entries: buildProjectRows(
      entries.filter((entry) => entry.kind === kind),
      options,
    ),
  })).filter((group) => group.entries.length > 0);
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
