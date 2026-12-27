import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";

import { ContactForm } from "@/features/contact/components/contact-form";

import { messages, renderIntl } from "./intl";

const { Contact } = messages.fr;

it("ties each error to its control", async () => {
  renderIntl(<ContactForm />);
  const name = screen.getByLabelText(Contact.name);
  const message = screen.getByLabelText(Contact.message);
  expect(name).not.toHaveAttribute("aria-invalid", "true");

  await userEvent.click(screen.getByRole("button", { name: Contact.send }));

  expect(name).toBeInvalid();
  expect(name).toHaveAccessibleDescription(Contact.errorName);
  expect(message).toBeInvalid();
  expect(message).toHaveAccessibleDescription(expect.stringContaining(Contact.errorMessage));
});
