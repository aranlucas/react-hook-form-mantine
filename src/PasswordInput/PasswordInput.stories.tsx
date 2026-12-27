import { expect } from "storybook/test";
import preview from "../../.storybook/preview";
import { PasswordInput } from "./PasswordInput";
import { submitShowsError } from "../../.storybook/play";

const meta = preview.meta({
  title: "Inputs/PasswordInput",
  component: PasswordInput,
});

export const Primary = meta.story({
  args: {
    name: "test",
    placeholder: "Password",
    label: "Password",
    description: "Password must include at least one letter, number and special character",
  },
  parameters: {
    form: {
      defaultValues: {
        test: "",
      },
    },
  },
});

Primary.test("the visibility button reveals the password", async ({ canvas, userEvent }) => {
  const input = canvas.getByPlaceholderText("Password");

  await expect(input).toHaveAttribute("type", "password");
  await userEvent.click(canvas.getByRole("button", { name: "Toggle password visibility" }));
  await expect(input).toHaveAttribute("type", "text");
});

export const WithValidation = meta.story({
  tags: ["validation"],
  args: {
    name: "test",
    placeholder: "Password",
    label: "Password",
    rules: {
      required: {
        value: true,
        message: "Password is required",
      },
      minLength: {
        value: 8,
        message: "Password must be at least 8 characters",
      },
    },
  },
  parameters: {
    form: {
      defaultValues: {
        test: "",
      },
    },
  },
});

WithValidation.test("shows the error on submit", submitShowsError("Password is required"));
