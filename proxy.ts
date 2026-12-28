/**
 * Resolves the request locale and rewrites to the matching `[locale]` segment.
 *
 * Named `proxy.ts` rather than `middleware.ts` — that is the convention from
 * Next 16 on. The matcher skips `/api` (the image proxy lives outside the
 * `[locale]` segment), Next's own assets, and anything with a file extension.
 *
 * The home page alone follows the visitor's language, cookie first, then browser:
 * everywhere else the address decides (see `i18n/routing.ts`).
 *
 * It also answers 404 for an unknown article: under `cacheComponents` the page
 * streams its shell as a 200 before its own `notFound()` can run.
 */
import { type NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";

import { isLocale, routing } from "@/i18n/routing";
import { collectionNames } from "@/models/content/collections";
import { entryExists } from "@/server/content-loader";

const handleLocale = createMiddleware(routing);
const handleHome = createMiddleware({ ...routing, localeDetection: true });

/** Not a link followed inside the site: that one already states its language. */
function opensDocument(request: NextRequest): boolean {
  const destination = request.headers.get("sec-fetch-dest");
  return destination === null || destination === "document";
}

export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/" && opensDocument(request)) return handleHome(request);

  const segments = pathname.split("/").slice(1);
  const [segment, slug, ...rest] = isLocale(segments[0]) ? segments.slice(1) : segments;
  const collection = collectionNames.find((name) => name === segment);

  if (collection && slug && rest.length === 0 && !(await entryExists(collection, slug))) {
    // No route matches this path, so Next serves its not-found page with a real 404.
    return NextResponse.rewrite(new URL("/_missing/entry", request.url));
  }

  return handleLocale(request);
}

export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
