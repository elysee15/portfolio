/**
 * The one way to link or navigate inside the site: it reads `routing`, so how a
 * language appears in an address is decided there and nowhere else.
 */
import { createNavigation } from "next-intl/navigation";

import { routing } from "./routing";

export const { getPathname, Link, usePathname, useRouter } = createNavigation(routing);
