"use client";

import { useLocale, useTranslations } from "next-intl";
// The site's `Link` forces a prefix when it changes language: French would go
// through `/fr/...` and a redirect.
import NextLink from "next/link";
import { useEffect } from "react";

import { setLocaleCookie } from "@/i18n/locale-cookie";
import { getPathname, usePathname } from "@/i18n/navigation";
import { type Locale, routing } from "@/i18n/routing";

/**
 * FR / EN switch: a link to the same page in the other language.
 *
 * It also records the language of the page shown. The proxy only sees documents,
 * so without this a switch, or a step back over one, would leave the cookie behind.
 *
 * Deliberately undecorated: the label itself is the state, and a nav control is
 * a high-frequency target, so it animates no more than its `ThemeToggle`
 * neighbour (better-ui § 15).
 */
export function LocaleToggle() {
  const t = useTranslations("LocaleToggle");
  const locale = useLocale() as Locale;
  const pathname = usePathname();

  useEffect(() => setLocaleCookie(locale), [locale]);

  const next = routing.locales[(routing.locales.indexOf(locale) + 1) % routing.locales.length];

  return (
    <NextLink
      href={getPathname({ href: pathname, locale: next })}
      hrefLang={next}
      prefetch={false}
      scroll={false}
      aria-label={t("action", { language: t(locale) })}
      className="hover:text-foreground -my-2.5 py-2.5 no-underline transition-colors duration-fast ease-out"
    >
      {t(locale)}
    </NextLink>
  );
}
