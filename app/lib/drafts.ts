/**
 * The one place that decides whether draft notes are included. Drafts show on the dev server only;
 * production builds (and so the pre-render list, sitemap and command palette) never include them.
 *
 * Detection: Vite sets `import.meta.env.DEV` in app code, in tests and in react-router.config.ts
 * (Vite loads the config: `dev` → true, `build` → false). Plain Node, for example a script, has no
 * `import.meta.env`, so it falls back to the CLI command (`react-router dev`). Neither path relies on
 * NODE_ENV or on the shell, so it works the same on Windows, macOS and Linux.
 */
export function includeDrafts(): boolean {
  const dev: unknown = import.meta.env?.DEV;
  if (typeof dev === "boolean") return dev;
  return typeof process !== "undefined" && process.argv[2] === "dev";
}

/** True when a note with this front matter should be listed, routed and pre-rendered. */
export function isVisible(meta: { draft?: boolean }, drafts = includeDrafts()): boolean {
  return drafts || meta.draft !== true;
}
