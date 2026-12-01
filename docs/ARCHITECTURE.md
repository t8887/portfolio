# Architecture

How the project is put together, and why. Read [`STYLING.md`](STYLING.md) for the CSS side.

## 1. Key decisions

| Decision                                                            | Why                                                                                                                                                                                                                                                         |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **React Router 8, framework mode, `ssr: false` + `prerender`**      | Every page is rendered to real HTML at build time. Google and LinkedIn previews see full content, yet there is no server to run or pay for. Loaders run once, at build.                                                                                     |
| **SCSS Modules + CSS custom properties** (no Tailwind)              | Styling is separate from markup, scoped per component, and themed by CSS variables at runtime. Anyone who knows CSS can read it.                                                                                                                            |
| **Three-tier design tokens**                                        | Primitives → semantic theme → component tokens. A re-skin edits one theme file; a component variant edits that component's tokens.                                                                                                                          |
| **Build-time markdown** (`unified`, in `*.server.ts`)               | Notes and case studies become HTML during the build, so the browser downloads no markdown parser.                                                                                                                                                           |
| **CSS-first motion** (no animation library)                         | Scroll reveals use CSS scroll-driven animations with a no-JS fallback. Dropping the `motion` library cut the home page's JS from ~163 KB to ~120 KB gzipped (measured). Add a JS animation library only for an interaction CSS cannot do, and lazy-load it. |
| **Content as typed data** (`satisfies Site`, `satisfies Project[]`) | A typo or missing field fails `npm run typecheck` instead of breaking a page silently.                                                                                                                                                                      |
| **No barrel files** (`index.ts` re-exports)                         | Vite's performance guide advises importing modules directly; barrels slow dev and invite circular imports. Import the file: `~/components/ui/Button/Button`.                                                                                                |
| **No global state library**                                         | A static content site doesn't need one. URL search params hold filter state; React state covers the rest.                                                                                                                                                   |

## 2. Layers and the import law

```
  routes/ + root.tsx      compose pages; may import anything
        │
  features/               page sections; may import components, hooks, lib,
        │                 and content TYPES (never content data)
  components/             generic UI; may import hooks, lib. Never content/features/routes
        │
  hooks/  lib/            helpers; never import UI
        │
  content/  config/       data and feature flags only; import nothing but content types
```

Arrows point downward only. These rules are **enforced by ESLint** (`eslint.config.js`, `no-restricted-imports`),
so a wrong import fails `npm run lint` with a message explaining the rule.

Why this matters:

- `components/` can be copied into another project unchanged: they never reach for this site's data.
- `features/` can be reused with different content, because content arrives as props.
- `content/` can be edited by someone who doesn't know React.

## 3. Data flow

```
app/content/site.ts ─┐
app/content/*.md ────┼─► route loader (build time) ─► route component ─► <Feature {...props}/> ─► <Card/>, <Button/>
                     │        uses lib/content.server.ts
```

- Content in `.ts` files is imported by routes directly.
- Markdown is read by `lib/content.server.ts` inside a route `loader`. Loaders only run at build time (pre-render),
  and `.server.ts` files never reach the browser.
- New slugs are picked up automatically: `react-router.config.ts` lists every project and note to pre-render.

## 4. Anatomy

**A component** (`app/components/ui/Card/`):

```
Card/
├── Card.tsx            Named export, exported props interface, extends native element props
└── Card.module.scss    Component tokens at the top, variants via [data-*] attributes
```

**A feature** (`app/features/projects/`): one folder per page section. It can hold several components,
their modules, and feature-only hooks. If something becomes useful in two features, promote it to `components/`.

**A route** (`app/routes/project-detail.tsx`): `loader` (optional) → `meta` → default component that wires content
into features. No styling and no business logic in routes.

## 5. Performance budget

| Metric                              | Budget                               | Scaffold (measured)                            |
| ----------------------------------- | ------------------------------------ | ---------------------------------------------- |
| First-load JS (gzip, all chunks)    | ≤ 150 KB                             | ~122 KB                                        |
| Lighthouse (mobile), all categories | ≥ 95                                 | check once deployed                            |
| Fonts                               | self-hosted, `unicode-range` subsets | browser downloads only the subsets a page uses |

## 6. Decision log

Add a row whenever you make a choice someone might later question.

| Date       | Decision                            | Reason                                                                                                                                |
| ---------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-01 | SCSS Modules instead of Tailwind    | Separate styling from markup; easier re-design and hand-over                                                                          |
| 2026-12-01 | Dropped `motion` for CSS animations | −41 KB gzipped JS; scroll-driven CSS covers reveals                                                                                   |
| 2026-12-01 | Markdown rendered at build time     | No parser shipped to readers                                                                                                          |
| 2026-12-01 | ESLint 9 (not 10)                   | `eslint-plugin-jsx-a11y` supports ESLint ≤ 9                                                                                          |
| 2026-12-02 | Added `react-icons` (`fa6` only)    | lucide v1 dropped brand logos. Only `FaLinkedinIn` and `FaGithub` ship (tree-shaken, ~1 KB each); the 1.6 MB package is dev-disk only |
