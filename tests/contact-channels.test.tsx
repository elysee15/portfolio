import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { ContactChannels } from "@/features/contact/components/contact-channels";

import { renderIntl } from "./intl";

const EMAIL = "elyseebleu1@gmail.com";

describe.each([
  ["fr", `Copier l’adresse email ${EMAIL}`, "Adresse email copiée"],
  ["en", `Copy the email address ${EMAIL}`, "Email address copied"],
] as const)("in %s", (locale, copy, copied) => {
  it("writes the address out, as a link to the mail client", () => {
    renderIntl(<ContactChannels />, { locale });
    expect(screen.getByRole("link", { name: EMAIL })).toHaveAttribute("href", `mailto:${EMAIL}`);
  });

  it("links to LinkedIn", () => {
    renderIntl(<ContactChannels />, { locale });
    expect(screen.getByRole("link", { name: /linkedin/i })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/elysee15",
    );
  });

  it("copies the address from the keyboard and announces it", async () => {
    const user = userEvent.setup();
    renderIntl(<ContactChannels />, { locale });
    const status = screen.getByRole("status");
    expect(status).toBeEmptyDOMElement();

    await user.tab();
    await user.tab();
    expect(screen.getByRole("button", { name: copy })).toHaveFocus();
    await user.keyboard("{Enter}");

    expect(await navigator.clipboard.readText()).toBe(EMAIL);
    expect(status).toHaveTextContent(copied);
  });
});
