import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";

import proxy from "@/proxy";

vi.mock("@/server/content-loader", () => ({
  entryExists: async (_collection: string, slug: string) => slug === "known",
}));

const ORIGIN = "http://localhost";
const ENGLISH = { "accept-language": "en-US,en;q=0.9,fr;q=0.5" };
const FRENCH = { "accept-language": "fr-FR,fr;q=0.9,en;q=0.5" };

/** What the visitor gets: the page served behind the address, or where they are sent. */
async function visit(path: string, headers: Record<string, string> = {}) {
  const response = await proxy(new NextRequest(`${ORIGIN}${path}`, { headers }));
  return {
    status: response.status,
    page: response.headers.get("x-middleware-rewrite")?.replace(ORIGIN, "") ?? path,
    location: response.headers.get("location")?.replace(ORIGIN, "") ?? null,
    cookie: response.cookies.get("NEXT_LOCALE")?.value,
    link: response.headers.get("link"),
  };
}

describe("addresses", () => {
  it.each([
    ["/projets", "/fr/projets"],
    ["/blog/known", "/fr/blog/known"],
    ["/en", "/en"],
    ["/en/projets", "/en/projets"],
    ["/en/blog/known", "/en/blog/known"],
  ])("serves %s from %s, whatever the browser and the cookie say", async (path, page) => {
    const visitors: Record<string, string>[] = [
      {},
      ENGLISH,
      FRENCH,
      { cookie: "NEXT_LOCALE=en" },
      { cookie: "NEXT_LOCALE=fr" },
    ];
    for (const headers of visitors) {
      expect(await visit(path, headers)).toMatchObject({ status: 200, page, location: null });
    }
  });

  it.each([
    ["/fr", "/"],
    ["/fr/projets", "/projets"],
    ["/fr/blog/known", "/blog/known"],
  ])("redirects %s to %s", async (path, location) => {
    expect(await visit(path, ENGLISH)).toMatchObject({ status: 307, location });
  });

  it("announces no alternate language in a header", async () => {
    expect((await visit("/projets")).link).toBeNull();
    expect((await visit("/en/projets")).link).toBeNull();
    expect((await visit("/")).link).toBeNull();
  });
});

describe("home page", () => {
  it.each([
    ["the cookie says English", { cookie: "NEXT_LOCALE=en", ...FRENCH }],
    ["the browser prefers English", ENGLISH],
  ])("redirects temporarily to /en when %s", async (_case, headers) => {
    expect(await visit("/", headers)).toMatchObject({ status: 307, location: "/en" });
  });

  it.each([
    ["nothing is stated", {}],
    ["any language is accepted", { "accept-language": "*" }],
    ["the browser prefers French", FRENCH],
    ["the browser speaks neither language", { "accept-language": "ja" }],
    ["the cookie says French", { cookie: "NEXT_LOCALE=fr", ...ENGLISH }],
  ])("serves French when %s", async (_case, headers) => {
    expect(await visit("/", headers)).toMatchObject({ status: 200, page: "/fr", location: null });
  });

  it("stays in French for a link followed from a French page", async () => {
    const headers = { cookie: "NEXT_LOCALE=en", "sec-fetch-dest": "empty" };
    expect(await visit("/", headers)).toMatchObject({ status: 200, page: "/fr", location: null });
  });
});

describe("language cookie", () => {
  it("follows the language of the page opened", async () => {
    expect((await visit("/projets", { cookie: "NEXT_LOCALE=en" })).cookie).toBe("fr");
    expect((await visit("/en/projets", { cookie: "NEXT_LOCALE=fr" })).cookie).toBe("en");
    expect((await visit("/projets", ENGLISH)).cookie).toBe("fr");
  });
});

describe("unknown content", () => {
  it.each([
    "/blog/unknown",
    "/projets/Bad%20Slug",
    "/en/blog/unknown",
    "/en/notes/unknown",
    "/en/projets/unknown",
  ])("sends %s to the not-found page", async (path) => {
    expect((await visit(path)).page).toBe("/_missing/entry");
  });

  it("leaves other paths to the routes", async () => {
    expect((await visit("/other/unknown")).page).toBe("/fr/other/unknown");
    expect((await visit("/en/other/unknown")).page).toBe("/en/other/unknown");
  });
});
