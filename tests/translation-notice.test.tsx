import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";

import { TranslationNotice } from "@/features/content/components/translation-notice";
import { messages } from "./intl";

vi.mock("next-intl/server", () => ({
  getLocale: async () => "en",
  getTranslations: async () => (key: "fallbackNotice") => messages.en.Content[key],
}));

it("is marked with the language it is written in, not the one of the entry", async () => {
  render(await TranslationNotice({ fallbackFrom: "fr" }));

  const notice = screen.getByRole("note");
  expect(notice).toHaveTextContent(messages.en.Content.fallbackNotice);
  expect(notice).toHaveAttribute("lang", "en");
});
