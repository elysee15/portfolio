import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import type { ProjectEntry } from "@/data/projects";
import { ProjectSections } from "@/features/projects/components/project-sections";
import { buildProjectGroups } from "@/features/projects/models/groups";
import { projectWords, renderIntl } from "./intl";

const company = (n: number): ProjectEntry => ({
  slug: `pro-${n}`,
  name: `Pro ${n}`,
  kind: "entreprise",
  company: "VEONE",
  stack: [],
  desc: { fr: "Description.", en: "Description." },
});

const personal = (slug: string, name: string, href?: string): ProjectEntry => ({
  slug,
  name,
  kind: "personnel",
  year: "2026",
  stack: [],
  desc: { fr: "Description.", en: "Description." },
  href,
});

/** Personal ones first: the page order must not come from the data order. */
const ENTRIES: readonly ProjectEntry[] = [
  personal("etude", "Avec étude", "https://etude.example/"),
  personal("en-ligne", "En ligne", "https://en-ligne.example/"),
  personal("sans-lien", "Sans lien"),
  ...Array.from({ length: 8 }, (_, i) => company(i)),
];

function renderSections() {
  const groups = buildProjectGroups(ENTRIES, {
    locale: "fr",
    words: projectWords("fr"),
    caseStudies: ["etude"],
  });
  return renderIntl(<ProjectSections groups={groups} withPreview={["etude", "en-ligne"]} />);
}

describe("ProjectSections", () => {
  it("titles the company section, then the personal one", () => {
    renderSections();

    const titles = screen.getAllByRole("heading", { level: 2 }).map((title) => title.textContent);
    expect(titles).toEqual(["Entreprise", "Personnel"]);
  });

  it("shows every row of both sections, with no tab and no button", () => {
    renderSections();

    const rows = (name: string) =>
      within(screen.getByRole("region", { name })).getAllByRole("listitem");
    expect(rows("Entreprise")).toHaveLength(8);
    expect(rows("Personnel")).toHaveLength(3);
    expect(screen.queryByRole("tab")).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("links a row to its case study, else to the live product, else nowhere", () => {
    renderSections();

    expect(screen.getByRole("link", { name: /Avec étude/ })).toHaveAttribute(
      "href",
      "/projets/etude",
    );
    expect(screen.getByRole("link", { name: /En ligne/ })).toHaveAttribute(
      "href",
      "https://en-ligne.example/",
    );
    expect(screen.getByText("Sans lien")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: /Sans lien/ })).not.toBeInTheDocument();
  });

  it("does not mount the cursor preview on a coarse pointer", async () => {
    const user = userEvent.setup();
    renderSections();

    await user.hover(screen.getByRole("link", { name: /En ligne/ }));

    expect(screen.getAllByText("En ligne")).toHaveLength(1);
  });

  it("reaches each linked row from the keyboard, in page order", async () => {
    const user = userEvent.setup();
    renderSections();

    await user.tab();
    expect(screen.getByRole("link", { name: /Avec étude/ })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole("link", { name: /En ligne/ })).toHaveFocus();
  });
});
