import { useFieldController } from "../internal/useFieldController";
import { type UseControllerProps, type FieldValues } from "react-hook-form";
import { Rating as $Rating, type RatingProps as $RatingProps } from "@mantine/core";

export type RatingProps<T extends FieldValues> = UseControllerProps<T> &
  Omit<$RatingProps, "value" | "defaultValue">;

export function Rating<T extends FieldValues>(props: RatingProps<T>) {
  const {
    field: { disabled, ...field },
    props: { disabled: fallbackDisabled, ...inputProps },
  } = useFieldController(props);

  // Mantine Rating uses readOnly to disable its interactive radio inputs.
  return (
    <$Rating
      {...field}
      {...inputProps}
      readOnly={(disabled ?? fallbackDisabled) ? true : inputProps.readOnly}
    />
  );
}
