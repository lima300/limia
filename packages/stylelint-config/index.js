// Stylelint config for LIMIA component CSS.
import { fileURLToPath } from "node:url";

export default {
  plugins: [fileURLToPath(new URL("./plugin.js", import.meta.url))],
  rules: {
    "limia/use-tokens": true,
    "limia/no-primitive-colors": true,
    // With @layer, !important is never needed to win specificity.
    "declaration-no-important": true,
  },
};
