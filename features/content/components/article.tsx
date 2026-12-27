import { getLocale, getTranslations } from "next-intl/server";

import { TranslationNotice } from "./translation-notice";
import { formatDate, formatDateTime } from "@/models/content/format";
import type { EntryMeta } from "@/models/content/types";

interface ArticleProps {
  meta: EntryMeta;
  children: React.ReactNode;
}

/**
 * Detail shell for blog posts and notes. The title lives here rather than in
 * the MDX body, so a `.mdx` file starts at `##`.
 *
 * `lang` is set from the entry, not from the page: an untranslated entry is
 * served in another language and a screen reader has to hear it that way.
 */
export async function Article({ meta, children }: ArticleProps) {
  const t = await getTranslations("Content");
  const locale = await getLocale();

  return (
    <article lang={meta.locale}>
      <header className="mb-12 flex flex-col gap-3">
        <TranslationNotice fallbackFrom={meta.fallbackFrom} />
        <h1 className="text-h1">{meta.title}</h1>
        <p className="text-meta text-muted-foreground flex flex-wrap gap-x-4 gap-y-1">
          <time dateTime={formatDateTime(meta.date)}>{formatDate(meta.date, locale)}</time>
          <span>{t("readingTime", { minutes: meta.readingMinutes })}</span>
          {meta.tags.length > 0 ? <span>{meta.tags.join(", ")}</span> : null}
        </p>
      </header>
      {children}
    </article>
  );
}
