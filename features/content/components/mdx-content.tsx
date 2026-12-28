/**
 * Renders an MDX body. A cached Server Component rather than a cached function
 * returning JSX: `use cache` stores the rendered RSC payload, and `source` is
 * a plain string, so the cache key stays clean.
 *
 * next-mdx-remote 6 defaults to `blockJS: true`, which *silently strips*
 * `{expression}` from the MDX. Content here is prose plus components, so the
 * default stands — but an author writing `{frontmatter.title}` will get
 * nothing and no warning.
 */

import { cacheLife } from "next/cache";
import { MDXRemote } from "next-mdx-remote/rsc";

import { mdxOptions } from "../models/mdx-options";
import { mdxComponents } from "./mdx-components";

/** The typography plugin sets the rhythm; the modifiers put it back on the project's type scale. */
const PROSE = [
  "prose prose-tokens max-w-none",
  "prose-headings:scroll-mt-24 prose-h2:text-heading prose-h3:text-subheading prose-h4:text-meta",
  "prose-table:text-meta prose-table:my-0 prose-th:font-medium prose-figcaption:mt-0",
  "prose-img:border-border-token prose-img:rounded-md prose-img:border",
  "prose-kbd:text-kbd prose-kbd:rounded-sm prose-kbd:px-1 prose-kbd:py-0.5 prose-kbd:font-normal prose-kbd:shadow-none",
].join(" ");

interface MdxContentProps {
  /** MDX body, frontmatter already stripped by the loader. */
  source: string;
}

export async function MdxContent({ source }: MdxContentProps) {
  "use cache";
  cacheLife("max");

  return (
    <div className={PROSE}>
      <MDXRemote
        source={source}
        components={mdxComponents}
        // The loader already split the frontmatter; parsing it again would
        // reintroduce a yaml / vfile-matter divergence.
        options={{ mdxOptions, parseFrontmatter: false }}
      />
    </div>
  );
}
