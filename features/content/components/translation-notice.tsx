import { getLocale, getTranslations } from "next-intl/server";

import type { Locale } from "@/i18n/routing";

interface TranslationNoticeProps {
  /** The language actually served, or `null` when the translation exists. */
  fallbackFrom: Locale | null;
}

/**
 * Says, in the language the reader asked for, that the entry below is not in
 * it. Server Component, zero JS. Quieter than a `Callout` — it frames the page
 * rather than interrupting it, so it is a line of meta, no box.
 *
 * It sits inside an element marked with the entry's language, so it states its own.
 */
export async function TranslationNotice({ fallbackFrom }: TranslationNoticeProps) {
  if (!fallbackFrom) return null;

  const t = await getTranslations("Content");

  return (
    <p role="note" lang={await getLocale()} className="text-meta text-muted-foreground mb-8">
      {t("fallbackNotice")}
    </p>
  );
}
