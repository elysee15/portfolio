import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "./button";

const meta = {
  title: "Components/Button",
  component: Button,
  args: { children: "Send" },
  argTypes: {
    variant: { control: "select", options: ["default", "outline", "ghost", "link"] },
    size: { control: "select", options: ["default", "icon"] },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Outline: Story = { args: { variant: "outline" } };
export const Ghost: Story = { args: { variant: "ghost" } };
export const Link: Story = { args: { variant: "link" } };
export const Disabled: Story = { args: { disabled: true } };

export const WithIcon: Story = {
  args: {
    variant: "outline",
    children: (
      <>
        <span aria-hidden className="icon-[plus] size-4" />
        Add
      </>
    ),
  },
};

export const Icon: Story = {
  args: {
    variant: "outline",
    size: "icon",
    "aria-label": "Light theme",
    children: <span aria-hidden className="icon-[sun] size-4" />,
  },
};
