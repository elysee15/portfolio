"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useMemo, useState, useSyncExternalStore, ViewTransition } from "react";

import { NewWindowHint } from "@/components/ui/text-link";
import type { ProjectRowData } from "../models/groups";

interface ProjectListProps {
  entries: readonly ProjectRowData[];
  /** Slugs whose live site has a preview — resolved on the server. */
  withPreview: readonly string[];
}

/** Same-origin proxy: the browser never talks to the product's host itself. */
function previewSrc(slug: string): string {
  return `/api/preview/${slug}`;
}

/** The preview card trails the cursor on a spring, not an easing. */
const FOLLOW = { visualDuration: 0.25, bounce: 0 } as const;
/** Enough to clear the pointer without the card covering the row it describes. */
const OFFSET_Y = 28;

/** The rows of one group, on the home page and on `/projets`. */
export function ProjectList({ entries, withPreview }: ProjectListProps) {
  const [preview, setPreview] = useState<ProjectRowData | null>(null);
  const finePointer = useFinePointer();

  const previewable = useMemo(() => {
    const live = new Set(withPreview);
    return entries.filter((entry) => live.has(entry.slug)).map((entry) => entry.slug);
  }, [entries, withPreview]);
  const warmed = useWarmPreviews(previewable, finePointer);

  // `useSpring` ignores `MotionConfig`, so the trailing is switched off here.
  const reduceMotion = useReducedMotion();
  const x = useSpring(0, FOLLOW);
  const y = useSpring(0, FOLLOW);

  // The card is mounted where the pointer already is: without the jump it would
  // spring in from wherever it was last hidden. Between two rows it is still on
  // screen, so it keeps trailing.
  function point(event: React.PointerEvent, jump: boolean) {
    if (jump || reduceMotion) {
      x.jump(event.clientX);
      y.jump(event.clientY + OFFSET_Y);
      return;
    }
    x.set(event.clientX);
    y.set(event.clientY + OFFSET_Y);
  }

  return (
    <>
      <ol className="divide-border-token border-border-token divide-y border-b [&>li]:duration-base [&>li]:ease-out [&:has(:focus-visible)>li:not(:has(:focus-visible))]:opacity-50 [&>li]:transition-opacity pointer-fine:[&:has(:hover)>li:not(:hover)]:opacity-50">
        {entries.map((entry) => (
          <li key={entry.slug}>
            <ProjectRow
              entry={entry}
              onEnter={(event) => {
                point(event, preview === null);
                if (finePointer) setPreview(entry);
              }}
              onMove={(event) => point(event, false)}
              onLeave={() => setPreview((shown) => (shown === entry ? null : shown))}
            />
          </li>
        ))}
      </ol>

      <AnimatePresence>
        {preview ? (
          <motion.div
            aria-hidden
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.25, 1, 0.5, 1] }}
            style={{ x, y }}
            className="pointer-events-none fixed top-0 left-0 z-50"
          >
            {/* The name is the backdrop: the image fades in on top of it. */}
            <div className="border-border-token bg-hover text-meta text-muted-foreground relative flex aspect-[16/10] w-72 -translate-x-1/2 items-center justify-center overflow-hidden rounded-lg border p-4 text-center">
              {preview.name}
              {previewable.includes(preview.slug) ? (
                // The bytes come from `/api/preview/<slug>`, already proxied and
                // cached for a week; `next/image` would only add a second
                // indirection in front of it.
                /* oxlint-disable-next-line nextjs/no-img-element */
                <img
                  key={preview.slug}
                  src={previewSrc(preview.slug)}
                  alt=""
                  loading="eager"
                  decoding="async"
                  className={`duration-base ease-out absolute inset-0 size-full object-cover object-top transition-opacity ${
                    warmed.has(preview.slug) ? "opacity-100" : "opacity-0"
                  }`}
                />
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

interface ProjectRowProps {
  entry: ProjectRowData;
  onEnter: (event: React.PointerEvent) => void;
  onMove: (event: React.PointerEvent) => void;
  onLeave: () => void;
}

/**
 * One row. An `href` makes it a link — arrow and all; without one it stays
 * plain text, so the hover never promises a page that does not exist. Case
 * studies go through `next/link`; a project with no case study written yet
 * points at the live product instead and opens in a new tab.
 */
function ProjectRow({ entry, onEnter, onMove, onLeave }: ProjectRowProps) {
  const body = (
    <>
      <span className="flex items-baseline gap-4">
        {/* Pairs with `CaseStudy`. The home page and `/projets` both render this
            row, so one that leads elsewhere must not morph between the two. */}
        <ViewTransition
          name={`projets-${entry.slug}`}
          share={entry.href && !entry.external ? "title-morph" : "none"}
          default="none"
        >
          <span>{entry.name}</span>
        </ViewTransition>
        <span className="text-meta text-muted-foreground relative ml-auto flex items-center tabular-nums">
          {entry.meta}
          {entry.href ? (
            // In the margin, so the meta column stays flush with or without it.
            <span
              aria-hidden
              className="icon-[arrow-right] duration-base ease-out group-hover:text-foreground group-focus-visible:text-foreground absolute left-full ml-1 size-4 transition-colors"
            />
          ) : null}
        </span>
      </span>
      <span className="text-muted-foreground">{entry.desc}</span>
    </>
  );

  // No tint and no inset: the row's hover is the dimming of its siblings on the
  // `ol` above, so the shell only has to hold the two lines and the arrow. The
  // padding is what makes the row a 44px tap target on a phone.
  const shell = "group flex flex-col gap-1 py-4";

  const handlers = {
    onPointerEnter: onEnter,
    onPointerMove: onMove,
    onPointerLeave: onLeave,
  };

  if (!entry.href) {
    return (
      <div {...handlers} className={shell}>
        {body}
      </div>
    );
  }

  if (entry.external) {
    return (
      <a {...handlers} href={entry.href} target="_blank" rel="noreferrer" className={shell}>
        {body}
        <NewWindowHint />
      </a>
    );
  }

  return (
    <Link {...handlers} href={entry.href} className={shell}>
      {body}
    </Link>
  );
}

/**
 * Decodes the previews while the page is idle, and reports which ones are ready.
 *
 * A card fetched on hover would arrive a beat late every single time; decoding
 * them up front costs a handful of already-cached requests at the lowest
 * priority, and only on a device that can hover at all. Nothing is kept in the
 * DOM: the browser cache is the store, the set only drives the fade-in.
 */
function useWarmPreviews(slugs: readonly string[], enabled: boolean): ReadonlySet<string> {
  const [ready, setReady] = useState<ReadonlySet<string>>(() => new Set());

  useEffect(() => {
    if (!enabled || slugs.length === 0) return;

    let live = true;
    const images: HTMLImageElement[] = [];

    const warm = () => {
      for (const slug of slugs) {
        const image = new Image();
        image.decoding = "async";
        image.fetchPriority = "low";
        image.onload = () => {
          if (!live) return;
          setReady((done) => new Set(done).add(slug));
        };
        image.src = previewSrc(slug);
        images.push(image);
      }
    };

    // `requestIdleCallback` is still Safari-optional in 2026 — a macrotask is
    // the same promise, minus the scheduling hint.
    const idle = typeof window.requestIdleCallback === "function";
    const handle = idle
      ? window.requestIdleCallback(warm, { timeout: 2_000 })
      : window.setTimeout(warm, 1_000);

    return () => {
      live = false;
      for (const image of images) image.onload = null;
      if (idle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
    };
  }, [slugs, enabled]);

  return ready;
}

/**
 * The cursor preview is for a mouse on a wide screen only:
 * on a touch screen it would follow a tap it cannot track, and under `lg` the
 * card would cover the list it describes. `false` until mounted, so the server
 * HTML and the first client render agree.
 */
const FINE_POINTER = "(pointer: fine) and (min-width: 1024px)";

function subscribeToPointer(onChange: () => void) {
  const query = window.matchMedia(FINE_POINTER);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function useFinePointer(): boolean {
  return useSyncExternalStore(
    subscribeToPointer,
    () => window.matchMedia(FINE_POINTER).matches,
    () => false,
  );
}
