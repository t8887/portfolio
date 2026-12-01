# Onkar Sawant — Portfolio

A static personal portfolio built with React Router (pre-rendered, no server), TypeScript and SCSS Modules.
Everything is split into **content**, **components** and **theme**, so any part can be changed or reused on its own.

> New here? Read this page (5 min), then skim [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) and
> [`docs/STYLING.md`](docs/STYLING.md) (10 min). [`docs/RECIPES.md`](docs/RECIPES.md) has step-by-step "how do I…" guides.

## Quick start

```bash
nvm use          # Node 22 (see .nvmrc)
npm install
npm run dev      # http://localhost:5173
```

| Script                | What it does                                                          |
| --------------------- | --------------------------------------------------------------------- |
| `npm run dev`         | Local dev server with hot reload                                      |
| `npm run build`       | Production build. Every page is pre-rendered to `build/client/`       |
| `npm run preview`     | Serve the production build locally                                    |
| `npm run typecheck`   | Generate route types + TypeScript check                               |
| `npm run lint`        | ESLint, including the folder import rules                             |
| `npm run lint:styles` | Stylelint for all `.scss`                                             |
| `npm run test`        | Unit tests (Vitest)                                                   |
| `npm run check`       | **Everything above + format check.** Must pass before every commit/PR |

## The mental model (four lines)

1. **Content** (`app/content/`) is plain typed data and markdown. Changing words never means touching a component.
2. **Routes** (`app/routes/`) read content and pass it as props into **features** (`app/features/`: page sections).
3. **Features** are built from generic **components** (`app/components/`), which know nothing about this site.
4. **Styles**: tokens → theme → component modules. Re-skin the whole site by swapping one theme file.

```
content ──► routes ──► features ──► components
                 (props)        (props)
styles:  primitives ──► theme (semantic) ──► component tokens (*.module.scss)
```

## Folder map

```
app/
├── root.tsx            HTML shell, fonts, global styles, error/404 page
├── routes.ts           URL map: every page is listed here
├── routes/             One file per page: meta + loader + wiring. No styling.
├── content/            ✏️  ALL text, links, numbers. types.ts defines their shape
│   ├── projects/       Case-study bodies (markdown), one per project slug
│   └── notes/          Notes (markdown + front matter); file name = URL slug
├── features/           Page sections (hero, projects, notes…). Receive content as props
├── components/
│   ├── ui/             Generic building blocks: Button, Card, Tag, SectionHeading…
│   ├── layout/         Container, Section (and later Navbar, Footer…)
│   └── motion/         Reveal (CSS-only entrance animation)
├── hooks/              Reusable React hooks (no UI)
├── lib/                Pure helpers. *.server.ts runs at build time only
└── styles/             Global SCSS: tokens, themes, base, abstracts (see docs/STYLING.md)
docs/                   Architecture, styling, conventions, recipes
public/                 Static files served as-is (resume PDF, og image, favicon)
```

## Where do I change…?

| I want to change…                    | Go to                                                           |
| ------------------------------------ | --------------------------------------------------------------- |
| Any text, link, metric, project      | `app/content/*.ts` (shape in `app/content/types.ts`)            |
| A case study or note body            | `app/content/projects/<slug>.md`, `app/content/notes/<slug>.md` |
| Colours / fonts / radii for the site | `app/styles/themes/_olive-dark.scss` (or add a new theme)       |
| Spacing / type sizes / motion timing | `app/styles/tokens/_scales.scss`                                |
| How one component looks              | Its own `*.module.scss` next to the `.tsx`                      |
| A page's layout or what it shows     | `app/routes/<page>.tsx`                                         |
| Add a page                           | `app/routes.ts` + a new file in `app/routes/`                   |

## Deploy

Static output in `build/client/`. `vercel.json` sets the output folder and sends unknown URLs to the 404 page.

## Working with Claude Code

`CLAUDE.md` holds the rules Claude Code follows. `PLAN.md` is the product spec and build order.
