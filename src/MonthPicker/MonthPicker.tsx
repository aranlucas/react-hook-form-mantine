import type { AnyPickerProps, PickerProps } from "../DatePicker/PickerProps.js";
import { useFieldController } from "../internal/useFieldController";
import { type FieldValues, type UseControllerProps } from "react-hook-form";
import {
  MonthPicker as $MonthPicker,
  type DatePickerType,
  type MonthPickerProps as $MonthPickerProps,
} from "@mantine/dates";

export type MonthPickerProps<
  T extends FieldValues,
  Mode extends DatePickerType = DatePickerType,
> = UseControllerProps<T> & PickerProps<$MonthPickerProps<DatePickerType>, Mode>;

export function MonthPicker<T extends FieldValues>(
  props: MonthPickerProps<T, "default">,
): React.JSX.Element;
export function MonthPicker<T extends FieldValues>(
  props: MonthPickerProps<T, "multiple">,
): React.JSX.Element;
export function MonthPicker<T extends FieldValues>(
  props: MonthPickerProps<T, "range">,
): React.JSX.Element;
export function MonthPicker<T extends FieldValues, Mode extends DatePickerType = DatePickerType>(
  props: MonthPickerProps<T, Mode>,
): React.JSX.Element;
export function MonthPicker<T extends FieldValues>(props: AnyPickerProps<MonthPickerProps<T>>) {
  const { field, props: inputProps } = useFieldController(props);
  const isDisabled = field.disabled ?? inputProps.disabled;

  // Mantine has no disabled state for this control, so block all interaction.
  return <$MonthPicker {...field} {...inputProps} inert={isDisabled ? true : inputProps.inert} />;
}
