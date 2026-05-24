import globals from "globals";
import pluginJs from "@eslint/js";

/** @type {import('eslint').Linter.Config[]} */
export default [
  { languageOptions: { globals: globals.browser } },
  pluginJs.configs.recommended,

  // 📋 課題のカスタムルール
  {
    rules: {
      // 1. alert関数の使用を禁止する
      "no-alert": "error",

      // 2. 変数や関数などの名前を12文字以内に制限する
      "id-length": ["error", { min: 1, max: 12 }],

      // 👇 これを新しく追加します！「使っていない変数・関数」のエラーをオフにする設定です
      "no-unused-vars": "off",
    },
  },
];
