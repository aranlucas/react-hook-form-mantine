import { useFieldController } from "../internal/useFieldController";
import { type FieldValues, type UseControllerProps } from "react-hook-form";
import {
  InlineDateTimePicker as $InlineDateTimePicker,
  type InlineDateTimePickerProps as $InlineDateTimePickerProps,
} from "@mantine/dates";

export type InlineDateTimePickerProps<T extends FieldValues> = UseControllerProps<T> &
  Omit<$InlineDateTimePickerProps, "value" | "defaultValue">;

export function InlineDateTimePicker<T extends FieldValues>(props: InlineDateTimePickerProps<T>) {
  const { field, props: inputProps } = useFieldController(props);
  const isDisabled = field.disabled ?? inputProps.disabled;

  // Mantine has no disabled state for this control, so block all interaction.
  return (
    <$InlineDateTimePicker
      {...field}
      {...inputProps}
      inert={isDisabled ? true : inputProps.inert}
    />
  );
}
