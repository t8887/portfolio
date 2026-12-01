# Conventions

Short rules that keep the codebase predictable. Most are enforced by tooling; the rest are checked in review.

## Naming

| Thing                          | Style                        | Example                            |
| ------------------------------ | ---------------------------- | ---------------------------------- |
| Component file + folder        | PascalCase                   | `components/ui/Button/Button.tsx`  |
| Component stylesheet           | PascalCase `.module.scss`    | `Button.module.scss`               |
| Hooks                          | camelCase, `use` prefix      | `hooks/useScrollSpy.ts`            |
| Other TS modules               | kebab-case                   | `lib/reading-time.ts`              |
| Build-time-only modules        | `.server.ts` suffix          | `lib/content.server.ts`            |
| Routes                         | kebab-case                   | `routes/project-detail.tsx`        |
| Content slugs / markdown files | kebab-case                   | `notes/node-event-loop.md`         |
| CSS classes                    | kebab-case in SCSS           | `.hero-title` → `styles.heroTitle` |
| Tests                          | next to the code, `.test.ts` | `lib/reading-time.test.ts`         |

## Components

- **Named exports** only. Export the props interface (`export interface CardProps`).
- Extend the native element's props (`ComponentProps<"button">`) and spread `...rest`, so callers can pass
  `aria-*`, `id`, handlers etc. Always accept and merge `className` with `cn()`.
- Variants are props that become `data-*` attributes (`data-variant="ghost"`), styled in the module.
- One component per file; split when a file passes ~150 lines.
- Components never fetch or import content: data comes in as props.
- No barrel `index.ts` files: import the component file directly.

## TypeScript

- `strict` on; `any` is a lint error. Prefer `unknown` + narrowing.
- `import type` for types (lint-enforced): keeps type-only imports out of bundles.
- Content files use `satisfies <Type>`, so they're checked yet keep their exact literal types.
- Use the `~/` alias for anything outside the current folder; `./` only for files in the same folder.

## Accessibility (every PR)

- Real elements: `<button>` for actions, `<a>`/`<Link>` for navigation.
- Every section has a heading; landmark `<section>`s use `aria-labelledby`.
- Visible focus everywhere (`@include focus-ring`). Test with Tab only.
- Decorative icons get `aria-hidden`; icon-only buttons get `aria-label`.
- All motion inside `motion-safe`. Body text contrast ≥ 4.5 : 1.

## Testing strategy

| Layer                         | How it's checked                                                         |
| ----------------------------- | ------------------------------------------------------------------------ |
| Pure logic (`lib/`, `hooks/`) | Vitest unit tests                                                        |
| Types & content shape         | `npm run typecheck`                                                      |
| Architecture & a11y rules     | `npm run lint`                                                           |
| Styles rules                  | `npm run lint:styles`                                                    |
| Every page renders            | `npm run build` pre-renders all routes, so a broken page fails the build |
| Looks right                   | Manual check at 360 px and 1440 px, keyboard-only pass                   |

## Git

- Commit messages: [Conventional Commits](https://www.conventionalcommits.org): `feat(hero): add availability badge`,
  `fix(card): focus ring clipped`, `docs: add theming recipe`.
- Small commits, one concern each. The pre-commit hook (Husky + lint-staged) lints and formats staged files.
- **Definition of done:** `npm run check` passes.

## File encoding

All source files are UTF-8. `npm run check` runs `scripts/check-encoding.mjs`, which fails on invalid UTF-8, on the
Unicode replacement character, and on mojibake (UTF-8 text that was read as Windows-1252, so an accented letter
turns into two odd ones). On Windows, never rewrite files with PowerShell `Set-Content`/`Out-File` without
`-Encoding utf8`, and in scripts open files with an explicit `encoding="utf-8"`.
