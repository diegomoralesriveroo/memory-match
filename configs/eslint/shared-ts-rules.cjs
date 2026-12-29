/** @type {NonNullable<import('eslint').Linter.Config['rules']>} */
module.exports = {
  "no-debugger": "error",
  "no-console": ["warn", { allow: ["warn", "error"] }],
  "@typescript-eslint/no-explicit-any": "error",
  "@typescript-eslint/no-unused-vars": "error",
  "@typescript-eslint/consistent-type-imports": "error",
  "@typescript-eslint/no-floating-promises": "error",
  "@typescript-eslint/no-misused-promises": "error",
};
