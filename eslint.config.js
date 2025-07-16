// eslint.config.js
const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");
const eslintPluginPrettierRecommended = require("eslint-plugin-prettier/recommended");

module.exports = defineConfig([
  expoConfig,
  eslintPluginPrettierRecommended,
  {
    ignores: ["dist/*", ".expo", "node_modules"],
  },
  // Add overrides for Node.js environment
  {
    files: [
      "metro.config.js",
      "babel.config.js",
      "app.config.js",
      "*.config.js",
      "scripts/**",
      // Add more as needed
    ],
    languageOptions: {
      globals: {
        __dirname: "readonly",
        process: "readonly",
        module: "writable",
        require: "readonly",
        exports: "writable",
      },
      ecmaVersion: 2021,
      sourceType: "script",
    },
    env: {
      node: true,
      es2021: true,
    },
    rules: {
      // Optional: turn off React/React Native rules for Node files
      "react/react-in-jsx-scope": "off",
      "react-native/no-raw-text": "off",
    },
  },
]);
