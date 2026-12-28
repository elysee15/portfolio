import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";

import { CvActions } from "@/features/cv/components/cv-actions";

import { renderIntl } from "./intl";

afterEach(() => vi.unstubAllGlobals());

it("offers the PDF and printing in French", () => {
  renderIntl(<CvActions />, { locale: "fr" });

  const pdf = screen.getByRole("link", { name: "Télécharger le PDF" });
  expect(pdf).toHaveAttribute("href", expect.stringMatching(/\.pdf$/));
  expect(pdf).toHaveAttribute("download");
  expect(screen.getByRole("button", { name: "Imprimer" })).toBeInTheDocument();
});

it("offers only printing in English", async () => {
  const print = vi.fn();
  vi.stubGlobal("print", print);
  renderIntl(<CvActions />, { locale: "en" });

  expect(screen.queryByRole("link")).not.toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: "Print" }));
  expect(print).toHaveBeenCalledOnce();
});
