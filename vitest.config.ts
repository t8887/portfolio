import { defineConfig } from "vitest/config";

// Separate from vite.config.ts so the React Router plugin doesn't load during tests.
// Unit tests cover pure logic in app/lib and app/hooks. Name files *.test.ts next to the code.
export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    include: ["app/**/*.test.{ts,tsx}"],
  },
});
