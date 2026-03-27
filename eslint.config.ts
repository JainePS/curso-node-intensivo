import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";
import tsParser from "@eslint/js"
import unusedImports from "eslint-plugin-unused-imports"
import airbnbBaseTypescript from "eslint-config-airbnb-base-typescript"
import airbnbBase from "eslint-config-airbnb-base"

export default defineConfig([
  js.configs.recommended,
  tseslint.configs.recommended,
  { files: ["**/*.{js,mjs,cjs,ts,mts,cts}"], 
    plugins: { 
    "@typescript-eslint": tseslint,
    "unused-imports": unusedImports  
    }, 
    extends: ["js/recommended"], 
    languageOptions: { 
      globals: {
        ...globals.node, 
        ...globals.browser }, 
      parser: tsParser },
    rules:{
      ...airbnbBase.rules,
      ...airbnbBaseTypescript.rules,
      "no-unused-vars": "off"
    },
  settings: {
    extensions: ["js","jsx", ".ts", ".tsx" ] 
  } },
]);
