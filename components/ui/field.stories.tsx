import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Field } from "./field";
import { Input } from "./input";
import { Textarea } from "./textarea";

const meta = {
  title: "Components/Field",
  component: Field,
  subcomponents: { Input, Textarea },
  args: { label: "Name", children: <Input /> },
  argTypes: { children: { control: false } },
} satisfies Meta<typeof Field>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Placeholder: Story = { args: { children: <Input placeholder="Ada Lovelace" /> } };
export const Description: Story = { args: { description: "As you want it to be read." } };
export const Invalid: Story = { args: { error: "Your name is required." } };
export const Disabled: Story = { args: { disabled: true } };

export const Multiline: Story = {
  args: { label: "Message", description: "0 characters", children: <Textarea /> },
};

export const MultilineInvalid: Story = {
  args: { ...Multiline.args, error: "Write a message first." },
};
