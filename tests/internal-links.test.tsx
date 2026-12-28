import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { TextLink } from "@/components/ui/text-link";
import { ProjectList } from "@/features/projects/components/project-list";
import { CommandPalette } from "@/features/shell/components/command-palette";
import { NavLink } from "@/features/shell/components/nav-link";
import { renderIntl } from "./intl";

const { push, pathname } = vi.hoisted(() => ({ push: vi.fn(), pathname: vi.fn() }));

vi.mock("next/navigation", async (original) => ({
  ...(await original<typeof import("next/navigation")>()),
  useRouter: () => ({ push }),
  usePathname: pathname,
}));

// The site shows no language in its addresses yet, so a link that bypasses the
// shared entry point would look right. Prefixing English makes it stand out.
vi.mock("@/i18n/routing", async (original) => {
  const actual = await original<typeof import("@/i18n/routing")>();
  return { ...actual, routing: { ...actual.routing, localePrefix: "as-needed" } };
});

beforeEach(() => {
  push.mockClear();
  pathname.mockReturnValue("/");
});

describe("TextLink", () => {
  it("carries the language of the page", () => {
    renderIntl(<TextLink href="/projets">Lien</TextLink>, { locale: "en" });
    expect(screen.getByRole("link")).toHaveAttribute("href", "/en/projets");
  });

  it.each([
    "#contenu",
    "/cv.pdf",
    "/api/preview/ovation",
    "https://github.com",
    "//cdn.example/a",
    "mailto:a@b.example",
  ])("leaves %s alone", (href) => {
    renderIntl(<TextLink href={href}>Lien</TextLink>, { locale: "en" });
    expect(screen.getByRole("link")).toHaveAttribute("href", href);
  });
});

describe("NavLink", () => {
  it.each([
    ["/en/projets/ovation", "/projets", true],
    ["/en/projets", "/", false],
    ["/en", "/", true],
  ])("on %s, marks %s as current: %s", (current, href, active) => {
    pathname.mockReturnValue(current);
    renderIntl(<NavLink href={href}>Lien</NavLink>, { locale: "en" });

    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", href === "/" ? "/en" : `/en${href}`);
    if (active) expect(link).toHaveAttribute("aria-current", "page");
    else expect(link).not.toHaveAttribute("aria-current");
  });
});

describe("ProjectList", () => {
  it("carries the language to a case study, not to a live product", () => {
    const row = { meta: "2026", desc: "Description." };
    renderIntl(
      <ProjectList
        entries={[
          { ...row, slug: "un", name: "Un", href: "/projets/un", external: false },
          { ...row, slug: "deux", name: "Deux", href: "https://deux.example/", external: true },
        ]}
        withPreview={[]}
      />,
      { locale: "en" },
    );

    expect(screen.getByRole("link", { name: /Un/ })).toHaveAttribute("href", "/en/projets/un");
    expect(screen.getByRole("link", { name: /Deux/ })).toHaveAttribute(
      "href",
      "https://deux.example/",
    );
  });
});

describe("CommandPalette", () => {
  it.each([
    ["/contact", "/en/contact"],
    ["/#bio", "/en/#bio"],
  ])("opens %s in the language of the page", async (href, expected) => {
    const entry = { id: "x", group: "pages", groupLabel: "Pages", label: "Cible", href } as const;
    renderIntl(<CommandPalette entries={[entry]} open onOpenChange={() => {}} />, {
      locale: "en",
    });

    await userEvent.setup().click(screen.getByRole("option", { name: "Cible" }));
    expect(push).toHaveBeenCalledWith(expected);
  });
});
