/** @type {import("prettier").Config} */
export default {
  plugins: ["prettier-plugin-astro", "prettier-plugin-tailwindcss"],
  overrides: [
    {
      files: "*.astro",
      options: {
        parser: "astro",
        printWidth: 80,
        singleQuote: false,
        semi: true,
      },
    },
    {
      files: "*.tsx",
      options: {
        printWidth: 120,
        singleQuote: true,
        semi: false,
      },
    },
  ],
};
