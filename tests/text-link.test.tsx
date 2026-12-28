import { screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { TextLink } from "@/components/ui/text-link";
import { messages, renderIntl } from "./intl";

describe("TextLink", () => {
  it.each(["fr", "en"] as const)("announces a new window in the page's language (%s)", (locale) => {
    renderIntl(
      <TextLink href="https://github.com" target="_blank">
        GitHub
      </TextLink>,
      { locale },
    );

    expect(screen.getByRole("link")).toHaveAccessibleName(
      `GitHub ${messages[locale].Link.newWindow}`,
    );
  });
});
