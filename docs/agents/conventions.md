# Conventions — styling, content, languages

Read before writing UI, content or copy. Where files go: `.claude/rules/file-organization.md`.

## Design tokens

Defined in [app/globals.css](../../app/globals.css). Never hardcode a color, radius or duration.

- Scale: `--bg`, `--fg`, `--muted`, `--subtle`, `--border-token`, `--hover`, `--ice`
- shadcn semantics (`--background`, `--primary`, `--accent`, …) are mapped onto that scale
- Dark mode switches on `[data-theme="dark"]` — **not** a `.dark` class. The `dark:` Tailwind
  variant is remapped to match, so `dark:` still works.
- Motion: `--duration-fast|base|slow`, `--ease-out`, `--ease-in-out`. All zeroed under
  `prefers-reduced-motion: reduce`.
- `--destructive` and `--ice` (white-blue, drawn marks only) are the only non-gray values. Don't add accent colors.

## Spacing and layout

Two custom utilities in [app/globals.css](../../app/globals.css) own the page shell. Don't
hand-roll `max-w-*` / `px-*` on page wrappers — use these.

- `container-page` — centers, side margins 20px then 24px at ≥640px, max-width 640px (reading column).
- `layout-shell` — used once, in the root layout: puts the navigation in a 160px left rail at ≥1280px.

Widths live in `@theme`: `--container-reading`, `--container-rail`, `--gutter-page`, `--gutter-page-sm`.

Rhythm, on the default 4px Tailwind scale — stick to `1 2 3 4 6 8 12 16 24`:

- Home sections 64px apart → `gap-16`
- Section title → content 16px → `gap-4`

## Typography

Loaded with `next/font` in [app/layout.tsx](../../app/layout.tsx):

| Tailwind class | Font | Use |
|----------------|------|-----|
| `font-sans` (body default) | Google Sans Flex | body copy, headings, metadata, UI labels |
| `font-mono` | Geist Mono | code, `kbd` |

Semantic sizes — never pick a raw `text-lg` / `text-2xl`:

| Class | Size | Notes |
|-------|------|-------|
| `text-display` | 30 → 36px at ≥640px, 1.15 | the page's `h1`, articles included |
| `text-heading` | 24 / 1.3 | section titles (`h2`) |
| `text-subheading` | 20 / 1.4 | article `h3`, card titles; `font-normal` for a lead |
| body (no class) | 16 / 1.6 | `text-wrap: pretty`, set on `body` |
| `text-meta` | 14 / 1.4 | `tabular-nums`; pair with `text-muted-foreground` |
| `text-caption` | 12 / 1.4 | axis and group labels; pair with `text-muted-foreground` |
| `text-code` | 14px mono | code in prose, optically matched to the 16px body |
| `<kbd>` | 12px mono | styled in the base layer, no class needed |

Titles carry their own weight (500). `cn()` takes these classes for colors and drops one followed by
a `text-<color>`: inside `cn()`, set the size on the parent.

## Animation

CSS first, JS when earned. DESIGN.md § Motion decides which path an interaction takes —
read it before animating anything. The short form: Tailwind / plain CSS on the motion
tokens by default, [motion.dev](https://motion.dev) (`motion/react`) only for springs,
gestures, scroll, `layoutId`, staggers, `AnimatePresence` exits and interruptible motion.

What that means in code:

- Reach for `transition-*` / `animate-*` and the `--duration-*` / `--ease-*` tokens first.
  If a CSS transition reads the same as the JS one, ship the CSS.
- A `motion/react` component is a client island: `"use client"`, kept small, imported at
  the leaf. Don't pull a page into the client for one animated element.
- Reduced motion is handled for both paths already — CSS tokens zero out, and
  `<MotionConfig reducedMotion="user">` wraps the tree. Don't re-implement per component.

## shadcn

- Config: [components.json](../../components.json) — style `base-nova`, base color `neutral`,
  CSS variables on, RSC on, icon set Lucide.
- Icons are Iconify classes compiled to CSS masks, no JS: `<span aria-hidden className="icon-[plus] size-4" />`.
  Write the full class name (Tailwind scans the source). The stroke (1.5) is set in `lib/iconify.ts`. shadcn generates
  `lucide-react` imports: replace them.
- Add components with `bunx shadcn@latest add <name>`; they land in `components/ui/`.
- After adding, strip any color the generated component hardcodes and re-point it at the tokens.
- Primitives come from `@base-ui/react`, not Radix.
- Every primitive has a `<name>.stories.tsx` beside it; tokens are in `foundations.stories.tsx`.
  Sample copy in stories is plain English, not a message key.

## Components

- Server Components by default. Client islands only where DESIGN.md lists one
  (`BioTabs`, `CommandPalette`, games, forms…), each with `"use client"` at the top.
- `CommandPalette` is dynamically imported on first ⌘K.
- Content: MDX in `content/<locale>/<collection>/<slug>.mdx`, structured data in `data/`.
  Collections are `blog`, `notes`, `projets`; the loader is `server/content-loader.ts` and
  the MDX element map is `features/content/components/mdx-components.tsx`.
- `server/content-loader.ts` is the only module allowed to touch the filesystem. Every read
  lives in a `use cache` scope — `cacheComponents` is on, so an uncached `await readFile()`
  in a component is a build error. Keep `cacheLife` / `cacheTag` at the call site.
- Cached values are serialized: no `Date`, `URL` or class instance in `EntryMeta`. Dates are
  ISO `YYYY-MM-DD` strings, formatted by `models/content/format.ts`.

## Languages

FR / EN with `next-intl`, `localePrefix: "never"` — the locale is a `NEXT_LOCALE` cookie and
never appears in a URL. Routes live under `app/[locale]/`; `proxy.ts` rewrites onto them.

- UI labels are keys in `i18n/messages/<locale>.json`. Never hardcode a user-facing
  string in a component.
- Editorial prose in `data/` is `Localized` / `LocalizedList` (`i18n/localized.ts`).
- MDX lives at `content/<locale>/<collection>/<slug>.mdx`. A missing translation falls
  back to `fr` and renders `TranslationNotice`; it never 404s.
- A server component resolves prose to one language before handing it to a client island —
  both languages must never reach the browser.
- next-intl's navigation helpers are not used at all. Use `next/link`: under `"never"` the
  hrefs are identical, and next-intl's `Link` reaches for `headers()`, which throws inside a
  `use cache` scope.
- Switching locale is a cookie write (`i18n/locale-cookie.ts`) plus `router.refresh()`
  from `next/navigation`. Never next-intl's `useRouter`: it forces a locale prefix on a
  switch, so `/en/projets` costs a 307 back to `/projets` — three round trips instead of one.
