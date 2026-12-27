import { type ComponentProps } from "react";
import { type FieldValues, type UseControllerProps } from "react-hook-form";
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
