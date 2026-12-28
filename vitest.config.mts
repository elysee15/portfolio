import { resolve } from "node:path";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

/**
 * Unit tests for the client islands and the derivations behind them. Server
 * Components, the MDX loader and the routes are covered by Playwright
 * — jsdom cannot run them.
 */
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "."),
      // Next resolves this marker itself; Vitest gets the same empty module.
      "server-only": "next/dist/compiled/server-only/empty.js",
    },
  },
  test: {
    environment: "jsdom",
    // It imports `next/navigation` without an extension, which Node refuses.
    server: { deps: { inline: ["next-intl"] } },
    globals: true,
    setupFiles: ["./tests/setup.ts"],
    include: ["tests/**/*.test.{ts,tsx}"],
  },
});
