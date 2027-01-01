import { getFieldError } from "../internal/getFieldError";
import { useFieldController } from "../internal/useFieldController";
import { type FieldValues, type UseControllerProps } from "react-hook-form";
import { TagsInput as $TagsInput, type TagsInputProps as $TagsInputProps } from "@mantine/core";

export type TagsInputProps<T extends FieldValues> = UseControllerProps<T> &
  Omit<$TagsInputProps, "value" | "defaultValue">;

export function TagsInput<T extends FieldValues>({ onBlur, ...props }: TagsInputProps<T>) {
  const { field, fieldState, props: inputProps } = useFieldController(props);

  return (
    <$TagsInput
      {...field}
      error={getFieldError(fieldState)}
      // Mantine adds the typed text as a tag after calling onBlur, so let it change the value
      // before React Hook Form validates the blur.
      onBlur={(event) => {
        queueMicrotask(field.onBlur);
        onBlur?.(event);
      }}
      {...inputProps}
    />
  );
}
