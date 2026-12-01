# Recipes

Step-by-step guides for common changes. Finish every recipe with `npm run check`.

## Add a project (case study)

1. Add an entry to `app/content/projects.ts`. Typecheck tells you if a field is missing.
2. Create `app/content/projects/<slug>.md` with the sections: Context, Problem, What I built, Results.
3. Done. The project page is pre-rendered automatically (`react-router.config.ts` reads the list).

## Add a note

1. Create `app/content/notes/<slug>.md`:

   ```md
   ---
   title: My note
   date: 2026-12-01
   tags: [nodejs]
   summary: One line.
   draft: true
   ---

   ## First heading
   ```

2. `draft: true` shows it only in `npm run dev`. Set `false` to publish. At least one note must stay published: with `ssr: false` the build fails if `/notes/:slug` has no page to pre-render.

## Add a home-page section

1. Add its text to `app/content/` (new file or a field in an existing one) and its type to `types.ts`.
2. Create `app/features/<name>/<Name>.tsx` + `<Name>.module.scss`. Take everything as props.
3. Build it from `Section`, `SectionHeading`, `Card`, etc. Add a new generic component only if none fits.
4. In `app/routes/home.tsx`, import the content and render `<Name {...props} />`.

## Add a reusable component

1. Create `app/components/ui/<Name>/<Name>.tsx` + `<Name>.module.scss`.
2. Props: extend the native element's props, accept `className`, spread `...rest`.
3. Styles: component tokens at the top, variants via `data-*`, tokens only, mobile-first.
4. No imports from `content/`, `features/` or `routes/` (lint will stop you).

## Add a page

1. Register it in `app/routes.ts`: `route("about", "routes/about.tsx")`.
2. Create `app/routes/about.tsx` with `meta` (use `buildMeta`) and a default component.
3. Static pages are pre-rendered automatically. For dynamic `:slug` pages, add their paths in
   `react-router.config.ts`.

## Create a new theme

See [STYLING.md §5](STYLING.md#5-re-theming). Only semantic tokens change; never edit components to re-skin.

## Add an icon

Use `lucide-react`: `import { ArrowRight } from "lucide-react"`. Only imported icons ship. Decorative icons get
`aria-hidden`.

## Reuse a component in another project

Copy the component's folder plus `app/styles/abstracts/`, `app/styles/tokens/` and one theme file, and `lib/cn.ts`.
Components depend on nothing else.
