import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { TextLink } from "./text-link";

const meta = {
  title: "Components/TextLink",
  component: TextLink,
  args: { href: "/projets", children: "All projects" },
} satisfies Meta<typeof TextLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Internal: Story = {};
export const External: Story = {
  args: { href: "https://github.com", target: "_blank", children: "GitHub ↗" },
};
