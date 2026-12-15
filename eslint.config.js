import config from "@antfu/eslint-config";

// Formatting (indent/quotes/semicolons/wrapping) is owned by oxfmt
// (.oxfmtrc.json, 2 spaces) — ESLint only lints.
export default config({
  stylistic: false,
  typescript: true,
});
