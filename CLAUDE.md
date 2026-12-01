# CLAUDE.md — Onkar Sawant Portfolio

Static portfolio for a senior backend engineer seeking a **full-time** role.

- **What to build:** `PLAN.md` (product spec + build order in §11). Read the relevant section first, and tick its box when done.
- **How the code is organised:** `README.md` → `docs/ARCHITECTURE.md`, `docs/STYLING.md`, `docs/CONVENTIONS.md`, `docs/RECIPES.md`.
  Follow the matching recipe when adding a section, component, page, project, note or theme.

## Stack

React Router 8 (framework mode, `ssr: false`, every route pre-rendered) · React 19 · TypeScript strict · Vite 8 ·
SCSS Modules + CSS custom properties (`sass-embedded`) · `lucide-react` · build-time markdown (`unified`, `front-matter`) ·
Vitest · ESLint 9 · Stylelint · Prettier · Husky + lint-staged · Vercel (static).
Check current docs for React Router 8 / Vite 8 APIs instead of relying on memory.

## Commands

```bash
npm run dev          # local dev
npm run check        # typecheck + lint + lint:styles + format:check + test + build. Must pass before you finish
```

## Hard rules

1. **Frontend only.** No backend, server runtime, API routes, databases, AI chat or form services. Loaders run at build time only.
2. **Respect the import law** (`docs/ARCHITECTURE.md` §2, enforced by ESLint): routes → features → components → hooks/lib → content.
   Components never import content; features import content **types** only and get data as props from routes.
3. **All copy, links, dates and numbers live in `app/content/`.** Never hard-code them in components or features.
4. **Never invent content.** No made-up metrics, client names, dates or quotes. Missing → `TODO(onkar): …` in the content file.
5. **Styling:** SCSS Modules only, next to the component. Semantic tokens + scales only. No raw hex, no primitives
   (`--palette-*`) in components, no `!important`, `z-index` only via `var(--z-*)`. Variants via `data-*` + component tokens.
   No Tailwind, no CSS-in-JS, no inline style except setting a CSS variable.
6. **Motion:** CSS first (`Reveal`, `motion-safe` mixin). Don't add an animation library without asking.
7. **No barrel `index.ts` files.** Import files directly via the `~/` alias.
8. TypeScript strict, no `any`, `import type` for types. Named exports. One component per folder/file; split past ~150 lines.
9. Accessibility: semantic elements, visible focus, `aria-hidden` on decorative icons, contrast ≥ 4.5:1 for body text.
10. **Do not add:** LifeFeed, testimonials, a writing/blog section on the home page, contract/freelance wording,
    an AI chat/assistant card, or any backend. (The non-AI "At a glance" hero card is in scope.) jayaremala.com is a visual reference only: never copy its text, brand or code.
11. **Before finishing any task:** `npm run check` passes, and you've described what to eyeball at 360 px and 1440 px.

## Workflow

- One step from `PLAN.md` §11 per session, in order. Start by restating the step and what "done" means.
- New dependency? Say why, check its size, and record it in `docs/ARCHITECTURE.md` §6 decision log.
- End each session with: what changed, any `TODO(onkar)` added, and the suggested commit message (Conventional Commits).
