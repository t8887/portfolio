import { fileURLToPath } from "node:url";
import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [reactRouter()],
  // Frozen at build time so the pre-rendered HTML and the browser agree (no hydration mismatch).
  define: { __BUILD_DATE__: JSON.stringify(new Date().toISOString()) },
  resolve: {
    // Reads the "~/*" alias from tsconfig.json, so TS and Vite never disagree.
    tsconfigPaths: true,
  },
  css: {
    modules: {
      // Write kebab-case classes in SCSS (.hero-title), use camelCase in TSX (styles.heroTitle).
      localsConvention: "camelCaseOnly",
    },
    preprocessorOptions: {
      scss: {
        // Lets any .scss file write `@use "abstracts" as *;` without relative paths.
        loadPaths: [fileURLToPath(new URL("./app/styles", import.meta.url))],
      },
    },
  },
});
