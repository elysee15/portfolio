import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";

import { CopyEmail } from "@/components/copy-email";

import { renderIntl } from "./intl";

afterEach(() => {
  vi.restoreAllMocks();
  Reflect.deleteProperty(document, "execCommand");
});

/** jsdom has no `execCommand`, the fallback when the clipboard API refuses. */
it.each([
  [true, "Adresse email copiée"],
  [false, ""],
])("without the clipboard API, a fallback returning %s announces « %s »", async (ok, status) => {
  const user = userEvent.setup();
  vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("denied"));
  const execCommand = vi.fn(() => ok);
  Object.assign(document, { execCommand });
  renderIntl(<CopyEmail label="Copier" />);

  await user.click(screen.getByRole("button"));

  expect(execCommand).toHaveBeenCalledWith("copy");
  expect(screen.getByRole("status").textContent).toBe(status);
  expect(screen.getByRole("button")).toHaveFocus();
});
