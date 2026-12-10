import "@limia/fonts";
import "@limia/tokens/css";
import "@limia/tokens/css/sample-themes";
import "../src/styles/base.css";
import type { Preview } from "@storybook/react-vite";
import { LimiaProvider } from "../src/components/Provider/LimiaProvider";

/** Themes in the toolbar. ocean, graphite and contrast come from createTheme and prove components don't depend on LIMIA's colors. */
export const THEMES = ["light", "dark", "ocean", "ocean-dark", "graphite", "graphite-dark", "contrast", "contrast-dark"] as const;

const preview: Preview = {
  globalTypes: {
    theme: {
      description: "Theme",
      toolbar: {
        title: "Theme",
        icon: "paintbrush",
        dynamicTitle: true,
        items: THEMES.map((value) => ({ value, title: value })),
      },
    },
    locale: {
      description: "Language of built-in text",
      toolbar: {
        title: "Locale",
        icon: "globe",
        dynamicTitle: true,
        items: [
          { value: "en-US", title: "English" },
          { value: "pt-BR", title: "Português (Brasil)" },
        ],
      },
    },
  },
  initialGlobals: { theme: "light", locale: "en-US" },
  decorators: [
    (Story, context) => {
      document.documentElement.dataset.theme = String(context.globals.theme ?? "light");
      return (
        <LimiaProvider locale={String(context.globals.locale ?? "en-US")}>
          <Story />
        </LimiaProvider>
      );
    },
  ],
  parameters: {
    layout: "padded",
    controls: { expanded: true },
    // Any axe violation fails the story's test.
    a11y: { test: "error" },
  },
  tags: ["autodocs"],
};

export default preview;
