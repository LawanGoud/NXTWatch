import js from "@eslint/js";
import reactPlugin from "eslint-plugin-react";

export default [
  js.configs.recommended,

  {
    ignores: ["dist/**", "build/**", "node_modules/**"],

    files: ["src/**/*.{js,jsx}"],

    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: { ecmaFeatures: { jsx: true } },

      globals: {
        window: "readonly",
        document: "readonly",
        navigator: "readonly",
        fetch: "readonly",
        localStorage: "readonly",
        location: "readonly",
        setTimeout: "readonly",
        clearTimeout: "readonly",
        console: "readonly",
        IntersectionObserver: "readonly"
      }
    },

    plugins: {
      react: reactPlugin
    },

    rules: {
      // Ignore unused imports named React (React 17+)
      "no-unused-vars": ["off"],
      "no-unused-expressions": "off",

      // Turn off unused import rule fully
      "react/jsx-uses-react": "off",
      "react/react-in-jsx-scope": "off",

      // Disable "unused variable" for all cases globally
      "react/jsx-no-undef": "error",

      // Allow unused state variables like "avatarLoaded"
      "no-unused-vars": "off",

      // Disable warnings for unused variables in components
      "react/no-unused-state": "off",
      "react/no-unused-prop-types": "off"
    },

    settings: {
      react: { version: "detect" }
    }
  }
];
