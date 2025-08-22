import type { Meta, StoryObj } from "@storybook/react";
import { InputField } from "./Inputfield";

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof InputField>;

export const Default: Story = {
  args: {
    label: "Username",
    placeholder: "Enter username",
    helperText: "This is a helper text",
  },
};

export const WithError: Story = {
  args: {
    label: "Email",
    placeholder: "Enter email",
    invalid: true,
    errorMessage: "Invalid email format",
  },
};

export const PasswordField: Story = {
  args: {
    label: "Password",
    placeholder: "Enter password",
    type: "password",
    helperText: "Must be at least 8 characters",
  },
};
