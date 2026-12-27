"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

/** `--bg` in `app/globals.css`: a meta tag can't read a CSS variable. */
const BACKGROUND = { light: "#fafaf9", dark: "#0a0a0a" } as const;

const subscribeNever = () => () => {};
const onClient = () => true;
const onServer = () => false;

/**
 * Browser chrome color. Follows the OS until a theme is picked, then both tags
 * carry the picked one. React hoists them into `<head>`.
 */
export function ThemeColor() {
  const { theme } = useTheme();
  // The stored theme is unknown to the server, as in `ThemeToggle`.
  const mounted = useSyncExternalStore(subscribeNever, onClient, onServer);
  const forced = mounted && (theme === "light" || theme === "dark") ? theme : null;

  return (
    <>
      <meta
        name="theme-color"
        media="(prefers-color-scheme: light)"
        content={BACKGROUND[forced ?? "light"]}
      />
      <meta
        name="theme-color"
        media="(prefers-color-scheme: dark)"
        content={BACKGROUND[forced ?? "dark"]}
      />
    </>
  );
}
