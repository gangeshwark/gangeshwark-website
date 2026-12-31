import tsParser from "@typescript-eslint/parser";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import eslintConfigPrettier from "eslint-config-prettier/flat";
import eslintPluginAstro from "eslint-plugin-astro";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import solidPlugin from "eslint-plugin-solid";

const tsRecommendedRules = {
  ...tsPlugin.configs.recommended.rules,
  "@typescript-eslint/no-explicit-any": "off",
};

export default [
  {
    ignores: ["dist/**", ".astro/**", "node_modules/**", "**/*.d.ts"],
  },
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaVersion: "latest",
        sourceType: "module",
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    plugins: {
      "@typescript-eslint": tsPlugin,
    },
    rules: tsRecommendedRules,
  },
  ...eslintPluginAstro.configs.recommended,
  {
    files: ["**/*.astro"],
    plugins: {
      "@typescript-eslint": tsPlugin,
    },
    rules: tsRecommendedRules,
  },
  {
    files: ["**/*.{jsx,tsx}"],
    plugins: {
      solid: solidPlugin,
    },
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    rules: {
      ...solidPlugin.configs["flat/typescript"].rules,
    },
  },
  {
    files: ["**/*.{astro,js,jsx,ts,tsx}"],
    plugins: {
      "simple-import-sort": simpleImportSort,
    },
    rules: {
      "simple-import-sort/imports": "error",
      "simple-import-sort/exports": "error",
    },
  },
  eslintConfigPrettier,
];
