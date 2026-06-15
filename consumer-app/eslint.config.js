import js from "@eslint/js";
import globals from "globals";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import prettier from "eslint-config-prettier";
import tseslint from "typescript-eslint";

/**
 * ESLint flat config. Lints the app code (`src/`). Genuine-bug rules
 * (rules-of-hooks, unsafe patterns) are errors; stylistic / churny ones
 * (unused vars, explicit any, exhaustive-deps, fast-refresh) are warnings so
 * `npm run lint` stays green while still surfacing them. Generated code is out
 * of scope. Run: `npm run lint` (or `-- --fix`).
 */
export default tseslint.config(
  {
    ignores: ["dist", "src/generated", "client-package", "public/sw.js", "*.config.{js,ts}"],
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    languageOptions: {
      ecmaVersion: 2022,
      globals: { ...globals.browser, ...globals.serviceworker },
    },
    plugins: { "react-hooks": reactHooks, "react-refresh": reactRefresh },
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "react-refresh/only-export-components": ["warn", { allowConstantExport: true }],
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/no-explicit-any": "warn",
    },
  },
  // Must be last: turns off ESLint rules that conflict with Prettier.
  prettier,
);
