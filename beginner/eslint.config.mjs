// eslint.config.mjs

import js from "@eslint/js";
import globals from "globals";
import eslintConfigPrettier from "eslint-config-prettier/flat"

export default [
  { ignores: ["dist/", "coverage/"] },
  js.configs.recommended,
  {
    languageOptions: {
      globals: { ...globals.node },
    },
    rules: {
      eqeqeq: "error",
    },
  },
  eslintConfigPrettier,
];
