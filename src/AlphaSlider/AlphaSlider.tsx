import { useFieldController } from "../internal/useFieldController";
import { type FieldValues, type UseControllerProps } from "react-hook-form";
import {
  AlphaSlider as $AlphaSlider,
  type AlphaSliderProps as $AlphaSliderProps,
} from "@mantine/core";

export type AlphaSliderProps<T extends FieldValues> = UseControllerProps<T> &
  Omit<$AlphaSliderProps, "value" | "defaultValue">;

export function AlphaSlider<T extends FieldValues>(props: AlphaSliderProps<T>) {
  const { field, props: inputProps } = useFieldController(props);
  const isDisabled = field.disabled ?? inputProps.disabled;

  // Mantine has no disabled state for this control, so block all interaction.
  return <$AlphaSlider {...field} {...inputProps} inert={isDisabled ? true : inputProps.inert} />;
}
