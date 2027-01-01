import type { AnyPickerProps, PickerProps } from "./PickerProps.js";
import { useFieldController } from "../internal/useFieldController";
import { type FieldValues, type UseControllerProps } from "react-hook-form";
import {
  DatePicker as $DatePicker,
  type DatePickerProps as $DatePickerProps,
  type DatePickerType,
} from "@mantine/dates";

export type DatePickerProps<
  T extends FieldValues,
  Mode extends DatePickerType = DatePickerType,
> = UseControllerProps<T> & PickerProps<$DatePickerProps<DatePickerType>, Mode>;

export function DatePicker<T extends FieldValues>(
  props: DatePickerProps<T, "default">,
): React.JSX.Element;
export function DatePicker<T extends FieldValues>(
  props: DatePickerProps<T, "multiple">,
): React.JSX.Element;
export function DatePicker<T extends FieldValues>(
  props: DatePickerProps<T, "range">,
): React.JSX.Element;
export function DatePicker<T extends FieldValues, Mode extends DatePickerType = DatePickerType>(
  props: DatePickerProps<T, Mode>,
): React.JSX.Element;
export function DatePicker<T extends FieldValues>(props: AnyPickerProps<DatePickerProps<T>>) {
  const { field, props: inputProps } = useFieldController(props);
  const isDisabled = field.disabled ?? inputProps.disabled;

  // Mantine has no disabled state for this control, so block all interaction.
  return <$DatePicker {...field} {...inputProps} inert={isDisabled ? true : inputProps.inert} />;
}
