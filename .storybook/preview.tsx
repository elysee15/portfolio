import type { Preview } from "@storybook/nextjs-vite";
import { NextIntlClientProvider } from "next-intl";

import messages from "@/i18n/messages/en.json";
import { fontVariables } from "@/lib/fonts";

import "../app/globals.css";
import "./preview.css";

// On <html> like the root layout does, so `body` and portals resolve the fonts.
document.documentElement.classList.add(...fontVariables.split(" "), "antialiased");

const preview: Preview = {
  tags: ["autodocs"],
  parameters: {
    a11y: { test: "error" },
    // The canvas color is the `--bg` token, switched by the theme toolbar.
    backgrounds: { disable: true },
    options: { storySort: { order: ["Foundations", "Components"] } },
  },
  globalTypes: {
    theme: {
      description: "Theme",
      toolbar: { icon: "contrast", items: ["light", "dark"], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: "light" },
  decorators: [
    (Story, { globals }) => {
      document.documentElement.dataset.theme = globals.theme;
      return (
        <NextIntlClientProvider locale="en" messages={messages}>
          <Story />
        </NextIntlClientProvider>
      );
    },
  ],
};

export default preview;
