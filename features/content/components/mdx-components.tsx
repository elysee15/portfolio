/**
 * The HTML element map handed to `<MDXRemote>`: only what the typography plugin
 * (`prose`, in `mdx-content.tsx`) can't do. `not-prose` keeps the plugin off an
 * element that brings its own style.
 *
 * Plain object, no provider: RSC has no context, so `MDXProvider` is not an
 * option.
 */

import type { MDXRemoteProps } from "next-mdx-remote/rsc";

import { TextLink } from "@/components/ui/text-link";
import { Callout } from "./callout";
import { Figure } from "./figure";

type MdxComponentMap = NonNullable<MDXRemoteProps["components"]>;
type Props<T extends keyof React.JSX.IntrinsicElements> = React.ComponentPropsWithoutRef<T>;

function ProseLink({ className = "", ...props }: Props<"a">) {
  return <TextLink className={`not-prose ${className}`} {...props} />;
}

export const mdxComponents: MdxComponentMap = {
  // rehype-autolink-headings appends its own <a class="heading-anchor">; it is
  // decoration, so it must not pick up the underline treatment.
  a: ({ className, ...props }: Props<"a">) =>
    className?.includes("heading-anchor") ? (
      <a className={`not-prose ${className}`} {...props} />
    ) : (
      <ProseLink className={className} {...props} />
    ),

  // Markdown images carry no dimensions, so `next/image` would have to guess
  // an aspect ratio and ship layout shift. Use <Figure> when it matters.
  img: (props: Props<"img">) => (
    // oxlint-disable-next-line nextjs/no-img-element
    <img className="w-full" loading="lazy" decoding="async" alt="" {...props} />
  ),

  // A wide table scrolls in its own box instead of widening the page.
  table: (props: Props<"table">) => (
    <div className="my-8 overflow-x-auto">
      <table {...props} />
    </div>
  ),

  // Inline code only: rehype-pretty-code runs with `bypassInlineCode`.
  code: (props: Props<"code">) => (
    <code
      className="not-prose border-border-token bg-hover text-code rounded-sm border px-1 py-0.5 font-mono"
      {...props}
    />
  ),
  // The frame lives on the generated figure (globals.css), so the horizontal
  // scrollbar sits inside the border instead of under it.
  pre: (props: Props<"pre">) => (
    <pre
      className="not-prose text-code overflow-x-auto py-4 font-mono [&_code]:border-0 [&_code]:bg-transparent [&_code]:p-0"
      {...props}
    />
  ),

  Callout,
  Figure,
  TextLink: ProseLink,
};
