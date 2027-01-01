import type { AnyPickerProps, PickerProps } from "../DatePicker/PickerProps.js";
import { useFieldController } from "../internal/useFieldController";
import { type FieldValues, type UseControllerProps } from "react-hook-form";
import {
  YearPicker as $YearPicker,
  type DatePickerType,
  type YearPickerProps as $YearPickerProps,
} from "@mantine/dates";

export type YearPickerProps<
  T extends FieldValues,
  Mode extends DatePickerType = DatePickerType,
> = UseControllerProps<T> & PickerProps<$YearPickerProps<DatePickerType>, Mode>;

export function YearPicker<T extends FieldValues>(
  props: YearPickerProps<T, "default">,
): React.JSX.Element;
export function YearPicker<T extends FieldValues>(
  props: YearPickerProps<T, "multiple">,
): React.JSX.Element;
export function YearPicker<T extends FieldValues>(
  props: YearPickerProps<T, "range">,
): React.JSX.Element;
export function YearPicker<T extends FieldValues, Mode extends DatePickerType = DatePickerType>(
  props: YearPickerProps<T, Mode>,
): React.JSX.Element;
export function YearPicker<T extends FieldValues>(props: AnyPickerProps<YearPickerProps<T>>) {
  const { field, props: inputProps } = useFieldController(props);
  const isDisabled = field.disabled ?? inputProps.disabled;

  // Mantine has no disabled state for this control, so block all interaction.
  return <$YearPicker {...field} {...inputProps} inert={isDisabled ? true : inputProps.inert} />;
}
