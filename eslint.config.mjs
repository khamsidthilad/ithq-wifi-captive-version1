import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import unusedImports from "eslint-plugin-unused-imports";

const eslintConfig = defineConfig([
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "node_modules/**",
    "*.config.js",
    "*.config.mjs",
    "*.config.ts",
  ]),

  ...nextVitals,
  ...nextTs,

  {
    plugins: {
      "unused-imports": unusedImports,
    },
    rules: {
      // ——— Unused code (clean code): treat as errors ———
      "unused-imports/no-unused-imports": "error",
      "unused-imports/no-unused-vars": [
        "error",
        {
          vars: "all",
          varsIgnorePattern: "^_",
          args: "after-used",
          argsIgnorePattern: "^_",
          ignoreRestSiblings: true,
        },
      ],
      // Turn off base rule when using unused-imports
      "@typescript-eslint/no-unused-vars": "off",

      // ——— Imports: no duplicates, no errors from bad imports ———
      "no-duplicate-imports": "error",
      // Prefer @/ alias when going up 2+ levels (clean folder structure)
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["../../**", "../../../**"],
              message:
                "Prefer @/ alias for imports outside current folder (e.g. @/components, @/lib).",
            },
          ],
        },
      ],

      // ——— General clean code ———
      "prefer-const": "error",
      "no-unused-expressions": ["error", { allowShortCircuit: true, allowTernary: true }],
      "no-console": ["warn", { allow: ["warn", "error"] }],

      // Optional: relax if too strict for your workflow
      "@typescript-eslint/no-explicit-any": "off",
    },
  },
]);

export default eslintConfig;
