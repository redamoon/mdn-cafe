// @ts-check
import withNuxt from "./.nuxt/eslint.config.mjs"
import prettier from "eslint-config-prettier"

export default withNuxt({
  rules: {
    "vue/multi-word-component-names": "off",
    "vue/no-multiple-template-root": "off",
    "@typescript-eslint/no-unused-vars": ["error"],
  },
}).append(prettier)
