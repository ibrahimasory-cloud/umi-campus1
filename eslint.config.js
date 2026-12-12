import js from "@eslint/js";
import { defineConfig, includeIgnoreFile } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";
import globals from "globals";
import { join } from "node:path";

export default defineConfig([
  includeIgnoreFile(join(import.meta.dirname, ".gitignore")),
  js.configs.recommended,
  {
    files: ["apps/web/src/**/*.{js,jsx}"],
    extends: [reactHooks.configs.flat.recommended],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
]);
