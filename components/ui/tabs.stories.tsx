import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

const meta = {
  title: "Components/Tabs",
  component: Tabs,
  subcomponents: { TabsList, TabsTrigger, TabsContent },
  args: { defaultValue: "short" },
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Underline: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList aria-label="Biography">
        <TabsTrigger value="short">Short</TabsTrigger>
        <TabsTrigger value="long">Long</TabsTrigger>
      </TabsList>
      <TabsContent value="short">Frontend developer in Abidjan.</TabsContent>
      <TabsContent value="long">Frontend developer in Abidjan, by the Ébrié lagoon.</TabsContent>
    </Tabs>
  ),
};

/** No rail: for a list that sits in a header drawing its own border. */
export const Bare: Story = {
  render: (args) => (
    <Tabs {...args}>
      <TabsList variant="bare" aria-label="Biography">
        <TabsTrigger value="short">Short</TabsTrigger>
        <TabsTrigger value="long">Long</TabsTrigger>
      </TabsList>
      <TabsContent value="short">Frontend developer in Abidjan.</TabsContent>
      <TabsContent value="long">Frontend developer in Abidjan, by the Ébrié lagoon.</TabsContent>
    </Tabs>
  ),
};
