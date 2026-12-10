// Configuração de stylelint para o CSS dos componentes da LIMIA.
import { fileURLToPath } from "node:url";

export default {
  plugins: [fileURLToPath(new URL("./plugin.js", import.meta.url))],
  rules: {
    "limia/use-tokens": true,
    "limia/no-primitive-colors": true,
    // Com @layer, !important não é necessário para vencer a especificidade.
    "declaration-no-important": true,
  },
};
