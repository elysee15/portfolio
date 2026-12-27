# File organization — one folder per feature

Normative for this repo. Read before creating **any** new file, and before adding a
function to an existing one. The why: `docs/decisions/0001-features-et-couches.md`.

## Layers

| Layer | Role | May import |
|---|---|---|
| `app/` | routes: compose features, metadata, params | everything except `app/` |
| `features/<f>/components/` | rendering, client islands and their state | its models/ and server/, every shared layer |
| `features/<f>/models/` | pure: types, derivations, rules | `@/models`, `@/data`, `@/i18n`, `@/lib` |
| `features/<f>/server/` | network reads, `import "server-only"` | its models/, every shared layer but components |
| `components/ui/` | context-free primitives | `@/lib` |
| `models/<entity>/` | pure code over an entity 2+ features use | `@/data`, `@/i18n`, `@/lib` |
| `server/` | shared server-only code | `@/models`, `@/data`, `@/i18n`, `@/lib` |
| `data/<entity>.ts` | literals the author edits, serializable | `@/i18n` |
| `i18n/`, `lib/` | locale config; entity-free utilities | each other |

`bun run lint` rejects (`oxlint.config.ts`): a feature importing another, anything importing `app/`,
a shared layer importing a feature, React or `next/*` in a models/ or `data/` file, server code in a
models/ file or a primitive, and `node:fs` outside `server/`. Two things it cannot see: a client
island importing server code (`server-only` fails the build), and `i18n/` or `lib/` naming an entity.

## Where a piece of code goes

Ask in this order, stop at the first yes:

1. **Is it a route?** → `app/`, kept thin: params, metadata, composition.
2. **Is it a literal the author edits, not the developer?** → `data/<entity>.ts`.
3. **Does it know nothing but a primitive** (a date string, a number)? → `lib/<primitive>.ts`.
4. **Everything else is born in its feature**: it renders → components/, it fetches → server/,
   it computes → models/.

A name tells you when you got it wrong: `lib/experience.ts` names an entity, `lib/helpers.ts`
names nothing, `components/card.tsx` sits in no feature.

**New feature:** models/ first with a test in `tests/`, then components/, then the page mounts it.
Two features on one page: compose them in the page, never import across.

**Promoting:** when a **2nd** feature needs code, lint rejects the import. Don't work around it: move the
code (entity → `models/<entity>/`, primitive → `lib/`, UI → `components/ui/`, server → `server/`) and
update both callers. "It might be reused" is not a reason.

## Component files

- A Server Component computes nothing inline that a model could own. It reads data, calls the
  derivation, renders. `features/experience/components/experience.tsx` is the reference shape.
- A client island takes **plain serialized props**. Their types live next to the derivation that
  produces them (`features/experience/models/timeline.ts`), and the island imports them.
- One exported component per file, named after the file. No barrel `index.ts`: imports are
  explicit paths so a move is a grep, not a mystery.

## Before writing a new function

- Grep for the behaviour first (`Intl.`, `new Date(`, `slice(0, 4)`, the verb in its name).
  A second `Intl.DateTimeFormat` means the first one was in the wrong place: `lib/date.ts`.
- Two call sites is the threshold for extraction, not three. One call site plus an obvious
  second is already two.
- Prefer moving an existing function over writing a parallel one. Duplicated maths with
  different names is the failure this rule exists to prevent.
