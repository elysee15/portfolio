import { screen } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";

import { LocaleToggle } from "@/features/shell/components/locale-toggle";
import { renderIntl } from "./intl";

const { pathname } = vi.hoisted(() => ({ pathname: vi.fn() }));

vi.mock("next/navigation", async (original) => ({
  ...(await original<typeof import("next/navigation")>()),
  usePathname: pathname,
}));

beforeEach(() => {
  document.cookie = "NEXT_LOCALE=; Max-Age=0; Path=/";
});

it.each([
  ["fr", "/", "/en"],
  ["fr", "/projets/ovation", "/en/projets/ovation"],
  // The prerender sees the internal address, prefix included.
  ["fr", "/fr/projets", "/en/projets"],
  ["en", "/en", "/"],
  ["en", "/en/projets/ovation", "/projets/ovation"],
] as const)("in %s, leads from %s to %s", (locale, current, href) => {
  pathname.mockReturnValue(current);
  renderIntl(<LocaleToggle />, { locale });

  const link = screen.getByRole("link");
  expect(link).toHaveAttribute("href", href);
  expect(link).toHaveAttribute("hreflang", locale === "fr" ? "en" : "fr");
});

it("records the language of the page shown", () => {
  pathname.mockReturnValue("/en/projets");
  renderIntl(<LocaleToggle />, { locale: "en" });
  expect(document.cookie).toContain("NEXT_LOCALE=en");
});
