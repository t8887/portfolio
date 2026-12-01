/** @type {import('stylelint').Config} */
export default {
  extends: ["stylelint-config-standard-scss"],
  rules: {
    // Classes are kebab-case in SCSS; Vite exposes them as camelCase in TSX.
    "selector-class-pattern": ["^[a-z][a-z0-9]*(-[a-z0-9]+)*$", { message: "Use kebab-case class names" }],
    // CSS Modules escape hatch for styling markup you don't control.
    "selector-pseudo-class-no-unknown": [true, { ignorePseudoClasses: ["global"] }],
    // Tokens only: no raw hex colours outside the token and theme files.
    "color-no-hex": true,
    // One z-index scale, defined in tokens.
    "declaration-property-value-allowed-list": { "z-index": ["/^var\\(--z-/", "-1", "0", "auto"] },
  },
  overrides: [
    {
      files: ["app/styles/tokens/**", "app/styles/themes/**"],
      rules: { "color-no-hex": null },
    },
  ],
};
