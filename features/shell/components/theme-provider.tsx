"use client";

import { ThemeProvider as NextThemeProvider } from "next-themes";
import type { ReactNode } from "react";

import { ThemeColor } from "./theme-color";

interface ThemeProviderProps {
  children: ReactNode;
}

/**
 * The server's script runs before first paint. In the browser (a locale switch
 * remounts the layout) it can never run, and React warns unless it is a data block.
 */
const SCRIPT_PROPS =
  typeof window === "undefined" ? undefined : ({ type: "application/json" } as const);

/**
 * Writes `data-theme` on `<html>` before first paint, so dark mode never
 * flashes. `eb-theme` is the key the design prototype already uses.
 */
export function ThemeProvider({ children }: ThemeProviderProps) {
  return (
    <NextThemeProvider disableTransitionOnChange storageKey="eb-theme" scriptProps={SCRIPT_PROPS}>
      <ThemeColor />
      {children}
    </NextThemeProvider>
  );
}
