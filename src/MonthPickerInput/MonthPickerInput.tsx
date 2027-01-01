import type { AnyPickerProps, PickerProps } from "../DatePicker/PickerProps.js";
import { getFieldError } from "../internal/getFieldError";
import { useFieldController } from "../internal/useFieldController";
import { type FieldValues, type UseControllerProps } from "react-hook-form";
import {
  MonthPickerInput as $MonthPickerInput,
  type MonthPickerInputProps as $MonthPickerInputProps,
  type DatePickerType,
} from "@mantine/dates";

export type MonthPickerInputProps<
  T extends FieldValues,
  Mode extends DatePickerType = DatePickerType,
> = UseControllerProps<T> & PickerProps<$MonthPickerInputProps<DatePickerType>, Mode>;

export function MonthPickerInput<T extends FieldValues>(
  props: MonthPickerInputProps<T, "default">,
): React.JSX.Element;
export function MonthPickerInput<T extends FieldValues>(
  props: MonthPickerInputProps<T, "multiple">,
): React.JSX.Element;
export function MonthPickerInput<T extends FieldValues>(
  props: MonthPickerInputProps<T, "range">,
): React.JSX.Element;
export function MonthPickerInput<
  T extends FieldValues,
  Mode extends DatePickerType = DatePickerType,
>(props: MonthPickerInputProps<T, Mode>): React.JSX.Element;
export function MonthPickerInput<T extends FieldValues>(
  props: AnyPickerProps<MonthPickerInputProps<T>>,
) {
  const { field, fieldState, props: inputProps } = useFieldController(props);

  return <$MonthPickerInput {...field} error={getFieldError(fieldState)} {...inputProps} />;
}
