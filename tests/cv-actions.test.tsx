import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";

import { CvActions } from "@/features/cv/components/cv-actions";

import { renderIntl } from "./intl";

afterEach(() => vi.unstubAllGlobals());

it.each([
  { locale: "fr", download: "Télécharger le PDF", printing: "Imprimer" },
  { locale: "en", download: "Download PDF", printing: "Print" },
] as const)("offers the PDF and printing in $locale", async ({ locale, download, printing }) => {
  const print = vi.fn();
  vi.stubGlobal("print", print);
  renderIntl(<CvActions />, { locale });

  const pdf = screen.getByRole("link", { name: download });
  expect(pdf).toHaveAttribute("href", expect.stringMatching(new RegExp(`-${locale}\\.pdf$`)));
  expect(pdf).toHaveAttribute("download");
  await userEvent.click(screen.getByRole("button", { name: printing }));
  expect(print).toHaveBeenCalledOnce();
});
