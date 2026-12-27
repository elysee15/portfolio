import { readFileSync } from "node:fs";

import { render } from "@testing-library/react";
import { expect, it } from "vitest";

import { ThemeColor } from "@/features/shell/components/theme-color";

it("matches the --bg token of each theme", () => {
  const css = readFileSync("app/globals.css", "utf8");
  const tokens = [...css.matchAll(/--bg: (#\w+);/g)].map((match) => match[1]);

  render(<ThemeColor />);
  const metas = [...document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')];

  expect(tokens).toHaveLength(2);
  expect(metas.map((meta) => meta.content)).toEqual(tokens);
});
