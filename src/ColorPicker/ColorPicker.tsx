import { useFieldController } from "../internal/useFieldController";
import { type UseControllerProps, type FieldValues } from "react-hook-form";
import {
  ColorPicker as $ColorPicker,
  type ColorPickerProps as $ColorPickerProps,
} from "@mantine/core";

export type ColorPickerProps<T extends FieldValues> = UseControllerProps<T> &
  Omit<$ColorPickerProps, "value" | "defaultValue">;

export function ColorPicker<T extends FieldValues>(props: ColorPickerProps<T>) {
  const {
    field: { disabled, ...field },
    props: { disabled: fallbackDisabled, ...inputProps },
  } = useFieldController(props);

  const isDisabled = disabled ?? fallbackDisabled;

  // Mantine renders sliders and swatches inside a div, plus a separate hidden form input.
  return (
    <$ColorPicker
      {...field}
      {...inputProps}
      inert={isDisabled ? true : inputProps.inert}
      focusable={isDisabled ? false : inputProps.focusable}
      hiddenInputProps={
        isDisabled
          ? { ...inputProps.hiddenInputProps, disabled: true }
          : inputProps.hiddenInputProps
      }
    />
  );
}
