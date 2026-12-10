import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../Badge/Badge";
import { TabItem, Tabs } from "./Tabs";

const meta = {
  title: "Navigation/Tabs",
  component: Tabs,
  args: {
    "aria-label": "Course",
    children: [
      <TabItem key="overview" title="Overview">An accessible-interfaces course in 12 short lessons.</TabItem>,
      <TabItem key="lessons" textValue="Lessons" title={<>Lessons <Badge size="sm">12</Badge></>}>Lesson list.</TabItem>,
      <TabItem key="projects" title="Projects">Three guided projects.</TabItem>,
      <TabItem key="certificates" title="Certificates">Your certificates appear here.</TabItem>,
    ],
  },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Overflowing: Story = {
  render: ({ children: _items, ...args }) => (
    <div style={{ maxInlineSize: "20rem" }}>
      <Tabs {...args}>
        {["Overview", "Lessons", "Projects", "Certificates", "Discussion", "Resources"].map((name) => (
          <TabItem key={name} title={name}>{name} panel.</TabItem>
        ))}
      </Tabs>
    </div>
  ),
};

export const WithDisabledTab: Story = {
  render: ({ children: _items, ...args }) => (
    <Tabs {...args} disabledKeys={["certificates"]}>
      <TabItem key="overview" title="Overview">Overview panel.</TabItem>
      <TabItem key="lessons" title="Lessons">Lessons panel.</TabItem>
      <TabItem key="certificates" title="Certificates">Available after the course.</TabItem>
    </Tabs>
  ),
};
