import type { AnyPickerProps, PickerProps } from "../DatePicker/PickerProps.js";
import { getFieldError } from "../internal/getFieldError";
import { useFieldController } from "../internal/useFieldController";
import { type FieldValues, type UseControllerProps } from "react-hook-form";
import {
  DatePickerInput as $DatePickerInput,
  type DatePickerType,
  type DatePickerInputProps as $DatePickerInputProps,
} from "@mantine/dates";

export type DatePickerInputProps<
  T extends FieldValues,
  Mode extends DatePickerType = DatePickerType,
> = UseControllerProps<T> & PickerProps<$DatePickerInputProps<DatePickerType>, Mode>;

export function DatePickerInput<T extends FieldValues>(
  props: DatePickerInputProps<T, "default">,
): React.JSX.Element;
export function DatePickerInput<T extends FieldValues>(
  props: DatePickerInputProps<T, "multiple">,
): React.JSX.Element;
export function DatePickerInput<T extends FieldValues>(
  props: DatePickerInputProps<T, "range">,
): React.JSX.Element;
export function DatePickerInput<
  T extends FieldValues,
  Mode extends DatePickerType = DatePickerType,
>(props: DatePickerInputProps<T, Mode>): React.JSX.Element;
export function DatePickerInput<T extends FieldValues>(
  props: AnyPickerProps<DatePickerInputProps<T>>,
) {
  const { field, fieldState, props: inputProps } = useFieldController(props);

  return <$DatePickerInput {...field} error={getFieldError(fieldState)} {...inputProps} />;
}
