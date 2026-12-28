/**
 * Level → fill, shared by the grid island and the legend beside it. Full
 * class strings, never interpolated fragments: Tailwind scans the source as
 * text and would not emit a class it can't read whole.
 *
 * Its own module rather than an export of the island: a value imported from a
 * `"use client"` file reaches a Server Component as a client reference, not as
 * the array itself, and `FILL.map` would throw during the prerender.
 */
/** An empty day in gray (`--fg` at 8 %), then `40 / 60 / 80 / 100 %` of `--ice`. */
export const FILL = ["bg-foreground/8", "bg-ice/40", "bg-ice/60", "bg-ice/80", "bg-ice"] as const;

/**
 * Five gray steps, dimmed for the game. The year stays readable under the
 * board, but a level-4 day can no longer be mistaken for the snake — which is
 * drawn at full `--fg` over it.
 */
export const GAME_FILL = [
  "bg-foreground/4",
  "bg-foreground/10",
  "bg-foreground/16",
  "bg-foreground/22",
  "bg-foreground/28",
] as const;
