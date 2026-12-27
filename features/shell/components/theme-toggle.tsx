"use client";

import { useTheme } from "next-themes";
import { useTranslations } from "next-intl";
import { useCallback, useSyncExternalStore } from "react";

/** Never-changing store: `false` while rendering on the server, `true` after. */
const subscribeNever = () => () => {};
const onClient = () => true;
const onServer = () => false;

/** Full class names, so Tailwind finds them in the source. */
const ICONS = {
  system: "icon-[monitor]",
  light: "icon-[sun]",
  dark: "icon-[moon]",
} as const;

export function ThemeToggle() {
  const t = useTranslations("Theme");
  const { theme, setTheme, themes } = useTheme();

  // next-themes reads localStorage on its first client render, so the stored
  // choice can't be shown until the tree is mounted.
  const mounted = useSyncExternalStore(subscribeNever, onClient, onServer);

  const cycle = useCallback(() => {
    setTheme((current) => themes[(themes.indexOf(current) + 1) % themes.length]);
  }, [setTheme, themes]);

  const current = mounted && (theme === "light" || theme === "dark") ? theme : "system";
  const label = t(current);

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={t("action", { theme: label })}
      title={t("label", { theme: label })}
      // Negative margins: 44px wide touch target without moving the neighbours.
      className="hover:text-foreground -mx-3.5 -my-2.5 px-3.5 py-2.5 transition-colors duration-fast ease-out"
    >
      <span aria-hidden className={`${ICONS[current]} inline-block size-4 align-[-0.1875em]`} />
    </button>
  );
}
