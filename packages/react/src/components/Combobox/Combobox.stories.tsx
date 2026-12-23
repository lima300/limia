import type { Meta, StoryObj } from "@storybook/react-vite";
import { Combobox, ComboboxItem } from "./Combobox.tsx";

const cities = [
  "Belo Horizonte",
  "Brasília",
  "Curitiba",
  "Florianópolis",
  "Fortaleza",
  "Manaus",
  "Porto Alegre",
  "Recife",
  "Rio de Janeiro",
  "Salvador",
  "São Paulo",
  "Vitória da Conquista",
].map((name) => <ComboboxItem key={name}>{name}</ComboboxItem>);

const meta = {
  title: "Forms/Combobox",
  component: Combobox,
  parameters: {
    docs: {
      description: {
        component:
          "A text field with a list of options that narrows as you type, for picking one of many (more than about 15) known options. Accents and case don't matter. For a short list, Select is simpler and better on phones.",
      },
    },
    specimen: { width: "22rem", fill: true },
  },
  args: { label: "City", description: "Type to filter: \"sao\" finds São Paulo.", children: cities },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof Combobox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Options with a second line, to tell similar options apart. */
export const WithDescriptions: Story = {
  args: {
    label: "Track",
    description: undefined,
    defaultSelectedKey: "a11y",
    children: [
      <ComboboxItem key="a11y" textValue="Accessibility" description="8 lessons · Beginner">
        Accessibility
      </ComboboxItem>,
      <ComboboxItem key="tokens" textValue="Design tokens" description="5 lessons · Intermediate">
        Design tokens
      </ComboboxItem>,
      <ComboboxItem key="react" textValue="React components" description="12 lessons · Advanced">
        React components
      </ComboboxItem>,
    ],
  },
};

export const Invalid: Story = { args: { error: "Choose a city from the list." } };
export const Disabled: Story = { args: { disabled: true, defaultSelectedKey: "Recife" } };
