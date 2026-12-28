import { screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";

import { PostList } from "@/features/content/components/post-list";
import type { EntryMeta } from "@/models/content/types";
import { renderIntl } from "./intl";

vi.mock("next-intl/server", () => ({
  getLocale: async () => "fr",
  getTranslations: async () => (key: string) => key,
}));

const long: EntryMeta<"blog"> = {
  collection: "blog",
  slug: "long",
  locale: "fr",
  fallbackFrom: null,
  filePath: "content/fr/blog/long.mdx",
  title: "Long",
  description: "Une description.",
  date: "2026-03-14",
  tags: [],
  draft: false,
  readingMinutes: 4,
};

it("leaves no empty element for an écrit without a description", async () => {
  const short = { ...long, slug: "court", title: "Court", description: undefined };
  renderIntl(await PostList({ posts: [long, short], basePath: "/blog" }));

  const [first, second] = screen.getAllByRole("listitem");
  expect(first.querySelector("p")).toHaveTextContent("Une description.");
  expect(second.querySelector("p")).toBeNull();
});
