import { ImageResponse } from "next/og";

import { loadGoogleFont } from "../server/og-font";

/** 1.91:1 — what every network crops to. Re-exported by each image route. */
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/**
 * The design tokens, duplicated as literals.
 *
 * Satori renders outside the document: there is no `globals.css` and no
 * `var(--fg)` to resolve. These four values must stay in step with the light
 * scale in `app/globals.css` by hand — the card is always light, so the dark
 * scale has no equivalent here.
 */
const token = {
  bg: "#fafaf9",
  fg: "#171716",
  muted: "#6b6b67",
  border: "#e7e7e4",
};

export interface OgCardInput {
  /** Beside the site name: a section, a collection or a role. */
  section: string;
  title: string;
  /** One line under the rule: a description, a date, a role. */
  footer?: string;
}

/**
 * The shared social card: the title in medium weight, a rule and a
 * footer, then the site name and the section.
 * Every route renders this one layout so a link to an écrit and a link to a
 * case study are recognisably the same site.
 */
export async function renderOgCard({
  section,
  title,
  footer,
}: OgCardInput): Promise<ImageResponse> {
  // Subset to the glyphs this card draws, plus the site name in the corner.
  const glyphs = `${section}${title}${footer ?? ""}Elysée Bleu`;
  const loaded = await Promise.all([
    loadGoogleFont("Google Sans Flex", 500, glyphs),
    loadGoogleFont("Google Sans Flex", 400, glyphs),
  ]);

  const fonts = loaded.filter((font) => font !== null);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        backgroundColor: token.bg,
        color: token.fg,
        padding: "80px",
        fontFamily: fonts.length > 0 ? "Google Sans Flex" : undefined,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            fontWeight: 500,
            fontSize: title.length > 70 ? 60 : 76,
            lineHeight: 1.15,
            letterSpacing: "-0.01em",
          }}
        >
          {title}
        </div>

        {footer ? (
          <div
            style={{
              display: "flex",
              marginTop: 32,
              paddingTop: 32,
              borderTop: `1px solid ${token.border}`,
              fontSize: 26,
              lineHeight: 1.4,
              color: token.muted,
            }}
          >
            {footer}
          </div>
        ) : null}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26 }}>
        <div style={{ display: "flex" }}>Elysée Bleu</div>
        <div style={{ display: "flex", color: token.muted }}>{section}</div>
      </div>
    </div>,
    // No `fonts` key at all when the fetch failed: Satori needs at least one
    // font and falls back to its own only when the option is absent.
    { ...ogSize, ...(fonts.length > 0 ? { fonts } : {}) },
  );
}
