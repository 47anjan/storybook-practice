import type { Meta, StoryObj } from "@storybook/nextjs";
import { Button } from "./button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
  args: {
    children: "Button",
    disabled: false,
  },
  argTypes: {
    variant: {
      name: "Variant",
      description: "Variant of the button",
      control: "select",
      options: ["default", "primary", "secondary", "success", "danger"],
      table: {
        defaultValue: {
          summary: "default",
        },
      },
    },
    disabled: {
      control: "boolean",
    },
    size: {
      name: "Size",
      description: "Size of the button",
      control: "select",
      options: ["sm", "md", "lg"],
      table: {
        defaultValue: {
          summary: "md",
        },
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Default: Story = {
  args: {
    variant: "default",
    children: "Default",
  },
};

export const Primary: Story = {
  args: {
    variant: "primary",
    children: "Primary",
  },
};

export const Secondary: Story = {
  args: {
    variant: "secondary",
    children: "Secondary",
  },
};

export const Success: Story = {
  args: {
    variant: "success",
    children: "Success",
  },
};

export const Danger: Story = {
  args: {
    variant: "danger",
    children: "Danger",
  },
};
