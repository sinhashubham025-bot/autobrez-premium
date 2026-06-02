import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

/**
 * Vitest configuration for AUTOBREZ.
 *
 * - The `@/*` alias mirrors tsconfig so test imports match app imports.
 * - Per-file environment is selected with a `// @vitest-environment jsdom`
 *   docblock (component tests). Everything else runs in the fast `node`
 *   environment (route handler + pure validation logic).
 */
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": resolve(__dirname, "."),
    },
  },
  test: {
    environment: "node",
    globals: true,
    setupFiles: ["./test/setup.ts"],
    include: ["test/**/*.{test,spec}.{ts,tsx}"],
    css: false,
  },
});
