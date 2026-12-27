# AGENTS.md — Portfolio elyseebleu

Next.js 16 (App Router, React 19, strict TS, Tailwind 4, shadcn on Base UI). Monochrome editorial portfolio, FR / EN.
Single source of agent instructions; the why: `docs/decisions/`. **Before any UI work, read `DESIGN.md`** (normative).

```
app/                 routes only: page, layout, metadata, route handlers; they compose features
features/<f>/        components/ models/ server/ (create a layer when needed) — one feature = one folder
  activity/          GitHub graph and the snake game     content/   article, lists, MDX elements
  contact/ cv/       contact form · print button         experience/ profile/ projects/   home sections
  seo/               metadata, JSON-LD, social cards     shell/     header, footer, palette, player, providers
components/ui/       context-free primitives (shadcn lands here)
models/content/      content entity shared by 2+ features: types, schemas, collections, format
server/              shared server-only code: the MDX loader
data/                editorial data the author edits, typed `Localized`
content/<locale>/    MDX entries: blog, notes, projets
i18n/                locale config and message files
lib/                 entity-free utilities (date, number, text, sound, fonts, cn)
tests/               Vitest unit tests
```

## Commands

Bun is the package manager and script runner; Next.js serves the app, never `Bun.serve()`.

- `bun install` deps + git hooks (hk, `brew install hk`) · `bun run dev` port 3000 · `bun <file>` instead of `node <file>`
- `bun run lint` / `bun run lint:fix` Oxlint, architecture boundaries included · `bun run format` oxfmt
- `bun run typecheck` `next typegen` + `tsc --noEmit`
- `bun run test` Vitest (jsdom). **Never `bun test`**: Bun's own runner ignores `vitest.config.mts`, so no DOM.
- **`bun run check`** = format check + lint + typecheck + test; run before handing back. Also `bun run build` for a feature.
- Hooks (`hk.pkl`): pre-commit formats and lints staged files, commit-msg enforces Conventional Commits,
  pre-push runs typecheck and tests. Never bypass them with `--no-verify`.
- Bun loads `.env` automatically: don't add `dotenv`. E2E is Playwright.

## Core rules (details on demand)

- A feature never imports another; nothing imports from `app/`. Relative paths inside a feature, `@/` elsewhere.
  Layers, where code goes, new feature, promotion: `.claude/rules/file-organization.md`. **Read before creating a file.**
- Styling, typography, shadcn, content, languages: `docs/agents/conventions.md`. **Read before writing UI or copy.**
- Server Components by default; client islands only where `DESIGN.md` lists one, fed plain serialized props.
- Never hardcode a color, radius or duration: tokens live in `app/globals.css`. `--destructive` is the only non-gray.
- **Always invoke the `better-ui` skill before any motion, hover/focus or interaction work**, even one `transition-*`.
- UI labels are keys in `i18n/messages/<locale>.json`, never a string in a component. Add every key to both locales.
- `server/content-loader.ts` is the only module touching the filesystem; every read sits in a `use cache` scope
  (except `entryExists`, called by `proxy.ts`, where it is unavailable).
- Language: **English** for code, comments, commits and `docs/agents/`; **French** for `docs/decisions/`.

## Security

- Validate every input at its boundary (URL params, frontmatter, remote responses). Secrets stay in `server/` layers,
  which start with `import "server-only"`.

## Dependencies

Closed list (`DESIGN.md` § Dependencies). Never add or remove one without an explicit human request; justify it in
`README.md`. Prefer a token or a few lines of CSS over a package.

## Definition of Done

Layers respected · non-trivial logic in models/ with a test · accessible (roles, labels, keyboard, reduced motion) ·
both locales filled · `DESIGN.md` followed · `bun run check` green · `bun run build` OK.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
