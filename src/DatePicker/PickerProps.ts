import type { DatePickerType, PickerBaseProps } from "@mantine/dates";

// Mantine accepts any DatePickerType in each mode. Only the default mode can omit type.
export type PickerProps<Props, Mode extends DatePickerType> = Omit<
  Props,
  "value" | "defaultValue" | "type" | "onChange"
> &
  Pick<PickerBaseProps<Mode>, "onChange"> &
  ("default" extends Mode ? { type?: Mode } : { type: Mode });

// Literal overloads also work when callers supply just the form type. The last overload
// keeps dynamic modes compatible. The implementation forwards any of their handlers.
type PickerHandler = {
  [Mode in DatePickerType]: PickerBaseProps<Mode>["onChange"];
}[DatePickerType];

export type AnyPickerProps<Props> = Omit<Props, "onChange"> & { onChange?: PickerHandler };
