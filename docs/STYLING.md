# Styling

Plain SCSS + CSS custom properties. No CSS framework. Three ideas carry the whole system.

## 1. Design tokens in three tiers

| Tier                         | Lives in                         | Example                                                 | Who uses it         |
| ---------------------------- | -------------------------------- | ------------------------------------------------------- | ------------------- |
| **1 · Primitives**           | `styles/tokens/_primitives.scss` | `--palette-lime-300: #d8de8a`                           | Only theme files    |
| **Scales**                   | `styles/tokens/_scales.scss`     | `--space-4`, `--text-display`, `--radius-lg`, `--z-nav` | Everyone            |
| **2 · Semantic (the theme)** | `styles/themes/_olive-dark.scss` | `--color-accent: var(--palette-lime-300)`               | Components          |
| **3 · Component**            | top of each `*.module.scss`      | `--button-bg: var(--color-accent)`                      | That component only |

Rules:

- Components use **semantic tokens and scales**, never primitives and never raw hex (Stylelint enforces "no hex").
- A semantic name must stay true when the value changes: `--color-accent`, not `--color-lime`.
- Variants change **component tokens**, not rules. See `Button.module.scss`:

```scss
.button {
  --button-bg: var(--color-accent); // tier 3 token
  background: var(--button-bg);

  &[data-variant="ghost"] {
    --button-bg: transparent; // variant = new token value
  }
}
```

## 2. Cascade layers: who wins

```scss
@layer reset, tokens, base; // styles/_layers.scss: lowest priority first
```

- Global CSS (reset, tokens, element defaults, `.prose`) lives **inside** layers.
- Component modules (`*.module.scss`) are **unlayered**, and unlayered CSS beats every layer.
- Result: a component always overrides globals, with no specificity fights and no `!important`.

## 3. Files

```
styles/
├── main.scss           Entry, imported once in root.tsx. Loads everything below in order
├── _layers.scss        Layer order (must load first: Sass requires @use before CSS)
├── abstracts/          Mixins & breakpoints only, emits no CSS. `@use "abstracts" as *;`
├── tokens/             _primitives.scss (tier 1), _scales.scss
├── themes/             _olive-dark.scss (default), _paper.scss (light example)
└── base/               _reset.scss, _elements.scss (plain HTML), _prose.scss (markdown)
```

`@import` is deprecated in Sass and will be removed in Dart Sass 3, so this project uses only `@use`/`@forward`.

## 4. Writing a component stylesheet

```scss
@use "abstracts" as *; // breakpoints + mixins (path resolved via vite.config.ts)

.card {
  // 1. Component tokens
  --card-bg: var(--color-surface-raised);

  // 2. Layout & look, using tokens only
  padding: var(--space-6);
  background: var(--card-bg);
  border-radius: var(--radius-card);

  // 3. Responsive: mobile-first
  @include up(md) {
    padding: var(--space-8);
  }

  // 4. Variants via data attributes
  &[data-tone="lime"] {
    --card-bg: var(--color-accent);
  }

  // 5. Motion only inside motion-safe
  @include motion-safe {
    transition: translate var(--duration-base) var(--ease-out);
  }
}
```

- Class names are **kebab-case** in SCSS (`.hero-title`) and **camelCase** in TSX (`styles.heroTitle`).
- Typography: `@include type(display | title | card-title | list-title | lead | role | body | ui | label | tag | badge)`. Never hand-pick sizes.
- Focus: `@include focus-ring`. Hidden-but-readable: `@include visually-hidden`.
- Breakpoints: `@include up(sm | md | lg | xl)` / `down(…)`.
- `z-index`: only `var(--z-*)` values (Stylelint enforces).

## 5. Re-theming

1. Copy `themes/_olive-dark.scss` → `themes/_my-theme.scss`.
2. Change the values on the right-hand side (map to primitives, or add new primitives first).
3. In `main.scss`, point the theme `@use` at your file. The whole site changes; no component edits.

To offer a second theme at runtime instead, scope it to `[data-theme="name"]` (see `_paper.scss`) and set
`<html data-theme="name">`.

## 6. Contrast (default theme, measured)

| Pair                    | Ratio    | Use                             |
| ----------------------- | -------- | ------------------------------- |
| text on bg              | 16.2 : 1 | ✅ body                         |
| text-muted on bg        | 6.4 : 1  | ✅ body-secondary               |
| text-faint on bg        | 3.6 : 1  | ⚠️ decoration / large text only |
| on-accent on accent     | 10.7 : 1 | ✅ buttons                      |
| on-brand-olive on olive | 8.8 : 1  | ✅ olive cards                  |

## 7. Type scale and the one size knob

Every `--text-*` token in `styles/tokens/_scales.scss` ends in `* var(--font-scale)`. `--font-scale` is `1` in the theme
(`themes/_olive-dark.scss`); set it to `1.1` and all text grows 10%, or `0.9` to shrink it.

Fluid sizes are written with the Sass function `fluid($min-px, $max-px)` (in `abstracts/_functions.scss`), which builds
`clamp(min, linear interpolation, max)` from a 390px viewport to a 1440px one:

```scss
--text-display: #{fluid(44, 68)}; // 44px on a phone, 68px from 1440px up
```

To change a size, edit the numbers in `_scales.scss`. To change weight, line-height or tracking, edit the role in
`abstracts/_mixins.scss`. Components never hand-pick either.
