import { type ComponentProps } from "react";
import { type FieldValues, type UseControllerProps } from "react-hook-form";
import { expect } from "storybook/test";
import preview from "../../.storybook/preview";
import { useFieldController } from "./useFieldController";

type CustomInputProps<T extends FieldValues> = UseControllerProps<T> &
  Omit<ComponentProps<"input">, "name" | "defaultValue"> & { label: string };

/** Any input can be bound with `useFieldController`: spread `field`, show `fieldState`. */
function CustomInput<T extends FieldValues>(props: CustomInputProps<T>) {
  const { field, fieldState, props: inputProps } = useFieldController(props);
  const { label, ...rest } = inputProps;

  return (
    <label>
      {label}
      <input {...field} value={field.value ?? ""} {...rest} />
      {fieldState.error ? <span role="alert">{fieldState.error.message}</span> : null}
    </label>
  );
}

const meta = preview.meta({
  title: "Recipes/useFieldController",
  component: CustomInput,
});

export const CustomInputStory = meta.story({
  name: "Custom input",
  args: {
    name: "test",
    label: "Nickname",
    rules: { required: "Nickname is required" },
  },
  parameters: {
    form: {
      defaultValues: {
        test: "",
      },
    },
  },
});

CustomInputStory.test("writes typed text to the form", async ({ canvas, userEvent }) => {
  await userEvent.type(canvas.getByRole("textbox", { name: "Nickname" }), "Ada");

  await expect(canvas.getByRole("status")).toHaveTextContent("Unsaved changes");
});

CustomInputStory.test("shows the validation error on submit", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Submit" }));

  await expect(await canvas.findByRole("alert")).toHaveTextContent("Nickname is required");
});
