import js from "@eslint/js";
import jsxA11y from "eslint-plugin-jsx-a11y";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import tseslint from "typescript-eslint";

/**
 * Architecture rules ("import law"). Higher layers may import lower ones, never the reverse:
 *
 *   routes/ + root.tsx   wire content into features (may import anything)
 *   features/            page sections; content TYPES only, never content data
 *   components/          generic UI; knows nothing about content or features
 *   hooks/ + lib/        helpers; never import UI
 *   content/ + config/   data and flags only; import nothing but content types
 */
const restrict = (patterns) => ({
  "@typescript-eslint/no-restricted-imports": ["error", { patterns }],
});

const noRoutes = { group: ["~/routes/*", "~/root"], message: "Only routes compose pages." };
const noFeatures = { group: ["~/features/*"], message: "Shared code must not depend on page features." };
const noComponents = { group: ["~/components/*"], message: "Helpers must not depend on UI." };
const noContent = { group: ["~/content/*"], message: "Components are content-agnostic: take data as props." };

export default tseslint.config(
  { ignores: ["build/", ".react-router/", "node_modules/"] },

  js.configs.recommended,
  ...tseslint.configs.recommended,
  reactHooks.configs.flat["recommended-latest"],
  jsxA11y.flatConfigs.recommended,

  {
    languageOptions: { globals: { ...globals.browser, ...globals.node } },
    rules: {
      "@typescript-eslint/no-explicit-any": "error",
      "@typescript-eslint/consistent-type-imports": "error",
      "no-console": ["warn", { allow: ["warn", "error"] }],
    },
  },

  // Import law, per folder
  { files: ["app/components/**"], rules: restrict([noRoutes, noFeatures, noContent]) },
  {
    files: ["app/features/**"],
    rules: {
      "@typescript-eslint/no-restricted-imports": [
        "error",
        {
          patterns: [
            noRoutes,
            {
              group: ["~/content/*", "!~/content/types"],
              message: "Features get content via props from routes.",
              allowTypeImports: true,
            },
          ],
        },
      ],
    },
  },
  { files: ["app/hooks/**", "app/lib/**"], rules: restrict([noRoutes, noFeatures, noComponents]) },
  {
    files: ["app/content/**", "app/config/**"],
    rules: restrict([
      noRoutes,
      noFeatures,
      noComponents,
      { group: ["~/lib/*", "~/hooks/*"], message: "Content is data only." },
    ]),
  },
);
