import type { Meta, StoryObj } from "@storybook/nextjs-vite";

/** The tokens of `app/globals.css`, read live: nothing here repeats a value. */
const meta = { title: "Foundations" } satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const COLORS = [
  ["--bg", "Page background"],
  ["--fg", "Text, headings"],
  ["--muted", "Dates, labels, inactive tabs"],
  ["--subtle", "Link underline at rest. Never for text"],
  ["--border-token", "List separators, tab rail"],
  ["--hover", "Hovered row, active palette item"],
  ["--ice", "Contribution graph, experience timeline. Never for text"],
  ["--destructive", "Errors only"],
];

export const Colors: Story = {
  render: () => (
    <ul className="divide-border-token divide-y">
      {COLORS.map(([token, usage]) => (
        <li key={token} className="flex items-center gap-4 py-3">
          <span
            aria-hidden
            className="border-border-token size-11 rounded-md border"
            style={{ background: `var(${token})` }}
          />
          <div>
            <code className="text-code font-mono">{token}</code>
            <p className="text-meta text-muted-foreground">{usage}</p>
          </div>
        </li>
      ))}
    </ul>
  ),
};

export const Typography: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <p className="text-display">text-display — Page title</p>
      <p className="text-heading">text-heading — Section title</p>
      <p className="text-subheading">text-subheading — Subsection, card title</p>
      <p>Body — The story is told through real context, not marketing copy.</p>
      <p className="text-meta text-muted-foreground">text-meta — 30 April 2026</p>
      <p className="text-caption text-muted-foreground">text-caption — Axis and group labels</p>
      <p className="text-code font-mono">text-code — bun run dev</p>
      <p>
        <kbd>⌘</kbd> <kbd>K</kbd>
      </p>
    </div>
  ),
};

export const Spacing: Story = {
  render: () => (
    <ul className="flex flex-col gap-3">
      {[1, 2, 3, 4, 6, 8, 12, 16, 24].map((step) => (
        <li key={step} className="text-meta flex items-center gap-4">
          <span className="w-8 text-right">{step}</span>
          <span
            aria-hidden
            className="bg-foreground h-3"
            style={{ width: `calc(var(--spacing) * ${step})` }}
          />
        </li>
      ))}
    </ul>
  ),
};

const RADII = [
  ["rounded-sm", "kbd, controls"],
  ["rounded-md", "cards"],
  ["rounded-lg", "palette, preview"],
];

export const Radii: Story = {
  render: () => (
    <ul className="flex flex-wrap gap-6">
      {RADII.map(([radius, usage]) => (
        <li key={radius} className="text-meta flex flex-col gap-2">
          <span aria-hidden className={`${radius} border-foreground h-16 w-24 border`} />
          {radius}
          <span className="text-muted-foreground">{usage}</span>
        </li>
      ))}
    </ul>
  ),
};

const DURATIONS = [
  ["--duration-fast", "Colors, underlines"],
  ["--duration-base", "Opacity, crossfades"],
  ["--duration-slow", "Heights, movement"],
];

/** Hover or focus the list. Durations are zero under reduced motion. */
export const Motion: Story = {
  render: () => (
    <button type="button" className="group flex w-full flex-col gap-4 text-left">
      {DURATIONS.map(([token, usage]) => (
        <span key={token} className="text-meta flex w-full flex-col gap-2">
          <span>
            {token} <span className="text-muted-foreground">{usage}</span>
          </span>
          <span
            aria-hidden
            className="bg-foreground ease-out size-4 rounded-sm transition-transform group-hover:translate-x-24 group-focus-visible:translate-x-24"
            style={{ transitionDuration: `var(${token})` }}
          />
        </span>
      ))}
    </button>
  ),
};

/** Any Lucide icon, as a class. The full name has to appear in the source. */
const ICONS = ["icon-[sun]", "icon-[moon]", "icon-[monitor]", "icon-[plus]"];

export const Icons: Story = {
  render: () => (
    <ul className="flex flex-wrap gap-6">
      {ICONS.map((icon) => (
        <li key={icon} className="text-meta flex items-center gap-2">
          <span aria-hidden className={`${icon} size-4`} />
          {icon}
        </li>
      ))}
    </ul>
  ),
};
