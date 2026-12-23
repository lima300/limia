import type { Meta, StoryObj } from "@storybook/react-vite";
import { ChevronDown, Copy, Ellipsis, Pencil, Share2, Trash2 } from "lucide-react";
import { Button } from "../Button/Button.tsx";
import { IconButton } from "../IconButton/IconButton.tsx";
import { Menu, MenuItem, MenuSection } from "./Menu.tsx";

const meta = {
  title: "Navigation/Menu",
  component: Menu,
  parameters: {
    docs: {
      description: {
        component:
          "A short list of actions behind a button, such as everything you can do with a lesson. Keep it to actions on what's in front of the person; to go somewhere use links, and to find any action in the app use CommandPalette.",
      },
    },
    specimen: { width: "26rem" },
  },
  args: {
    trigger: <Button iconEnd={<ChevronDown />}>Lesson actions</Button>,
    children: [
      <MenuItem key="edit">Edit the lesson</MenuItem>,
      <MenuItem key="duplicate">Duplicate</MenuItem>,
      <MenuItem key="share">Share with the class</MenuItem>,
    ],
  },
  argTypes: { trigger: { control: false }, children: { control: false } },
} satisfies Meta<typeof Menu>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Open, with icons, shortcuts, a disabled item and a destructive one in its own section. */
export const Open: Story = {
  args: {
    defaultOpen: true,
    trigger: <IconButton label="Lesson actions" icon={<Ellipsis />} tooltip={false} />,
    disabledKeys: ["share"],
    children: [
      <MenuSection key="lesson">
        <MenuItem key="edit" icon={<Pencil />} shortcut="⌘E">
          Edit the lesson
        </MenuItem>
        <MenuItem key="duplicate" icon={<Copy />} shortcut="⌘D">
          Duplicate
        </MenuItem>
        <MenuItem key="share" icon={<Share2 />} description="Publish the lesson first">
          Share with the class
        </MenuItem>
      </MenuSection>,
      <MenuSection key="danger">
        <MenuItem key="delete" icon={<Trash2 />} tone="danger">
          Delete the lesson
        </MenuItem>
      </MenuSection>,
    ],
  },
};

/** Items that stay checked: a choice that applies right away, such as sorting. */
export const Selection: Story = {
  args: {
    defaultOpen: true,
    trigger: <Button iconEnd={<ChevronDown />}>Sort lessons</Button>,
    selectionMode: "single",
    defaultSelectedKeys: ["recent"],
    children: [
      <MenuSection key="sort" title="Sort by">
        <MenuItem key="recent">Most recent</MenuItem>
        <MenuItem key="title">Title</MenuItem>
        <MenuItem key="length">Length</MenuItem>
      </MenuSection>,
    ],
  },
};
