/**
 * The contribution calendar's shapes, shared by the server fetch and the client
 * islands. JSON-serializable: they cross a `use cache` boundary.
 */

import type { IsoDate } from "@/lib/date";

/** `0` none → `4` the busiest quartile. Index into the opacity ramp. */
export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface ContributionDay {
  date: IsoDate;
  count: number;
  level: ContributionLevel;
}

/** Sunday → Saturday, one grid column. The first and last are partial. */
export interface ContributionWeek {
  /** The week's first day — a stable React key for the column. */
  id: IsoDate;
  /**
   * Empty cells above the first day, `0` for a full week. The trailing week
   * needs none: it simply stops early at the bottom of its column.
   */
  offset: number;
  days: readonly ContributionDay[];
}

export interface ContributionCalendar {
  total: number;
  weeks: readonly ContributionWeek[];
  start: IsoDate;
  end: IsoDate;
}

/**
 * Why three outcomes rather than a `null` or a throw: the section phrases a
 * missing token and an API outage differently, and a throw is not an option —
 * an error raised inside a `use cache` scope fails `next build`, caught by the
 * caller or not. A GitHub blip must cost a block of the page, never a deploy.
 */
export type CalendarResult =
  | { status: "ok"; calendar: ContributionCalendar }
  | { status: "no-token" }
  | { status: "unavailable" };
