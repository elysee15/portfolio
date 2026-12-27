import { getLocale, getTranslations } from "next-intl/server";
import { ViewTransition } from "react";

import { TextLink } from "@/components/ui/text-link";
import { formatDate, formatDateTime } from "@/models/content/format";
import type { EntryMeta } from "@/models/content/types";

interface PostListProps {
  posts: readonly EntryMeta[];
  /** URL prefix, e.g. `/blog`. */
  basePath: string;
}

/**
 * Chronological list of entries. Server Component, zero JS: the "focus the
 * hovered row" effect of DESIGN.md § Motion is `:has(:hover)` in CSS.
 */
export async function PostList({ posts, basePath }: PostListProps) {
  const t = await getTranslations("Content");
  const locale = await getLocale();

  if (posts.length === 0) {
    return <p className="text-muted-foreground">{t("empty")}</p>;
  }

  return (
    <ol className="divide-border-token divide-y pointer-fine:[&:has(:hover)>li:not(:hover)]:opacity-50 [&>li]:transition-opacity [&>li]:duration-base [&>li]:ease-out">
      {posts.map((post) => (
        // An untranslated entry keeps its own language so a screen reader
        // switches voice for it rather than reading French as English.
        <li key={post.slug} lang={post.locale} className="relative flex flex-col gap-1 py-4">
          {/* Only `CaseStudy` carries the other half of the pair; elsewhere the
              name matches nothing and nothing animates. */}
          <ViewTransition
            name={`${basePath.slice(1)}-${post.slug}`}
            share="title-morph"
            default="none"
          >
            {/* The overlay makes the whole row the link's target. */}
            <TextLink href={`${basePath}/${post.slug}`} className="after:absolute after:inset-0">
              {post.title}
            </TextLink>
          </ViewTransition>
          <p className="text-meta text-muted-foreground flex flex-wrap gap-x-4 gap-y-1">
            <time dateTime={formatDateTime(post.date)}>{formatDate(post.date, locale)}</time>
            <span>{t("readingTime", { minutes: post.readingMinutes })}</span>
          </p>
          {post.description ? <p className="text-muted-foreground">{post.description}</p> : null}
        </li>
      ))}
    </ol>
  );
}
