import { describe, expect, it } from "vitest";

import {
  buildPaletteEntries,
  filterEntries,
  type PaletteEntry,
} from "@/features/shell/models/palette-entries";
import { paletteLabels } from "./intl";

const CONTENT = {
  blog: [{ slug: "raccourcis", title: "Raccourcis clavier" }],
  projets: [{ slug: "paynah-console", title: "PAYNAH Console" }],
};

describe("buildPaletteEntries", () => {
  const entries = buildPaletteEntries(CONTENT, paletteLabels("fr"));

  it("opens with the home sections, in page order", () => {
    const sections = entries
      .filter((entry) => entry.group === "sections")
      .map((entry) => entry.label);

    expect(sections).toEqual(["Bio", "Expérience", "Projets", "Activité"]);
  });

  it("points a section at its anchor on the home page", () => {
    const bio = entries.find((entry) => entry.label === "Bio");

    expect(bio?.href).toBe("/#bio");
  });

  it("links a content entry to its route, under its own group", () => {
    const ecrit = entries.find((entry) => entry.label === "Raccourcis clavier");

    expect(ecrit?.href).toBe("/blog/raccourcis");
    expect(ecrit?.group).toBe("blog");
  });

  it("lists only the pages that exist", () => {
    const pages = entries.filter((entry) => entry.group === "pages").map((entry) => entry.href);

    expect(pages).toEqual(["/", "/projets", "/blog", "/cv", "/contact"]);
  });

  it.each([
    ["fr", "Écrits"],
    ["en", "Writing"],
  ] as const)("names the écrits in %s, page and group alike", (locale, label) => {
    const translated = buildPaletteEntries(CONTENT, paletteLabels(locale));

    expect(translated.find((entry) => entry.href === "/blog")?.label).toBe(label);
    expect(translated.find((entry) => entry.group === "blog")?.groupLabel).toBe(label);
  });

  it("gives every entry a unique id", () => {
    const ids = entries.map((entry) => entry.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it("stays flat and serializable — the island receives it as props", () => {
    for (const entry of entries) {
      expect(typeof entry.href).toBe("string");
      expect(Object.keys(entry).sort()).toEqual(["group", "groupLabel", "href", "id", "label"]);
    }
  });
});

describe("filterEntries", () => {
  const entries: readonly PaletteEntry[] = [
    {
      id: "a",
      group: "sections",
      groupLabel: "Sections",
      label: "Activité",
      href: "/#activite",
    },
    { id: "b", group: "pages", groupLabel: "Pages", label: "Contact", href: "/contact" },
  ];

  it("ignores accents and case", () => {
    expect(filterEntries(entries, "activite").map((e) => e.id)).toEqual(["a"]);
  });

  it("returns everything on an empty query", () => {
    expect(filterEntries(entries, "  ")).toHaveLength(2);
  });
});
