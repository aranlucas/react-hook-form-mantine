import { getFieldError } from "../internal/getFieldError";
import { useFieldController } from "../internal/useFieldController";
import { type UseControllerProps, type FieldValues } from "react-hook-form";
import { Radio as $Radio, type RadioProps as $RadioProps } from "@mantine/core";
import { RadioGroup } from "./RadioGroup/RadioGroup.js";

export type RadioProps<T extends FieldValues> = UseControllerProps<T> &
  Omit<$RadioProps, "value" | "defaultValue">;

/** Standalone radio input with react-hook-form controller. For use inside `RadioGroup`, use `Radio.Item` to avoid double controller registration. */
export function Radio<T extends FieldValues>({ onChange, ...props }: RadioProps<T>) {
  const {
    field: { value, ...field },
    fieldState,
    props: inputProps,
  } = useFieldController(props);

  return (
    <$Radio
      checked={!!value}
      {...field}
      error={getFieldError(fieldState)}
      // React Hook Form reads a radio's change event as its value attribute ("on" by default),
      // so store the checked state and hand the event to the caller's handler unchanged.
      onChange={(event) => {
        field.onChange(event.currentTarget.checked);
        onChange?.(event);
      }}
      {...inputProps}
    />
  );
}

Radio.Group = RadioGroup;

Radio.Item = $Radio;
