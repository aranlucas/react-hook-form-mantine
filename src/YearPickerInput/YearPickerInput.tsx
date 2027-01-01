import type { AnyPickerProps, PickerProps } from "../DatePicker/PickerProps.js";
import { getFieldError } from "../internal/getFieldError";
import { useFieldController } from "../internal/useFieldController";
import { type FieldValues, type UseControllerProps } from "react-hook-form";
import {
  YearPickerInput as $YearPickerInput,
  type DatePickerType,
  type YearPickerInputProps as $YearPickerInputProps,
} from "@mantine/dates";

export type YearPickerInputProps<
  T extends FieldValues,
  Mode extends DatePickerType = DatePickerType,
> = UseControllerProps<T> & PickerProps<$YearPickerInputProps<DatePickerType>, Mode>;

export function YearPickerInput<T extends FieldValues>(
  props: YearPickerInputProps<T, "default">,
): React.JSX.Element;
export function YearPickerInput<T extends FieldValues>(
  props: YearPickerInputProps<T, "multiple">,
): React.JSX.Element;
export function YearPickerInput<T extends FieldValues>(
  props: YearPickerInputProps<T, "range">,
): React.JSX.Element;
export function YearPickerInput<
  T extends FieldValues,
  Mode extends DatePickerType = DatePickerType,
>(props: YearPickerInputProps<T, Mode>): React.JSX.Element;
export function YearPickerInput<T extends FieldValues>(
  props: AnyPickerProps<YearPickerInputProps<T>>,
) {
  const { field, fieldState, props: inputProps } = useFieldController(props);

  return <$YearPickerInput {...field} error={getFieldError(fieldState)} {...inputProps} />;
}
