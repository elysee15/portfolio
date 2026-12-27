/**
 * Resolves the request locale and rewrites to the matching `[locale]` segment.
 *
 * Named `proxy.ts` rather than `middleware.ts` — that is the convention from
 * Next 16 on. The matcher skips `/api` (the image proxy lives outside the
 * `[locale]` segment), Next's own assets, and anything with a file extension.
 *
 * It also answers 404 for an unknown article: under `cacheComponents` the page
 * streams its shell as a 200 before its own `notFound()` can run.
 */
import { type NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";

import { routing } from "@/i18n/routing";
import { collectionNames } from "@/models/content/collections";
import { entryExists } from "@/server/content-loader";

const handleLocale = createMiddleware(routing);

export default async function proxy(request: NextRequest) {
  const [, segment, slug, ...rest] = request.nextUrl.pathname.split("/");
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
