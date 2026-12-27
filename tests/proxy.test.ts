import { NextRequest, NextResponse } from "next/server";
import { expect, it, vi } from "vitest";

import proxy from "@/proxy";

vi.mock("next-intl/middleware", () => ({ default: () => () => NextResponse.next() }));
vi.mock("@/server/content-loader", () => ({
  entryExists: async (_collection: string, slug: string) => slug === "known",
}));

const rewriteOf = async (path: string) =>
  (await proxy(new NextRequest(`http://localhost${path}`))).headers.get("x-middleware-rewrite");

it("sends an unknown article to the not-found page", async () => {
  expect(await rewriteOf("/blog/unknown")).toBe("http://localhost/_missing/entry");
  expect(await rewriteOf("/projets/Bad%20Slug")).toBe("http://localhost/_missing/entry");
});

it("leaves every other path to the locale routing", async () => {
  for (const path of ["/", "/blog", "/blog/known", "/contact", "/other/unknown"]) {
    expect(await rewriteOf(path)).toBeNull();
  }
});
