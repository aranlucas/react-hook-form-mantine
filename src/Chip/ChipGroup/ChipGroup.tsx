import { type FocusEventHandler } from "react";
import { ChipGroupContext } from "./ChipGroupContext";
import { useFieldController } from "../../internal/useFieldController";
import { type UseControllerProps, type FieldValues } from "react-hook-form";
import { type ChipGroupProps as $ChipGroupProps, ChipGroup as $ChipGroup } from "@mantine/core";

export type ChipGroupProps<T extends FieldValues> = UseControllerProps<T> &
  Omit<$ChipGroupProps<boolean>, "value" | "defaultValue"> & {
    /** Called when a Chip.Item input loses focus. */
    onBlur?: FocusEventHandler<HTMLInputElement>;
  };

/** Chip group that manages selection state via react-hook-form. Children should use `Chip.Item`, not the wrapped `Chip` component. */
export const ChipGroup = <T extends FieldValues>(props: ChipGroupProps<T>) => {
  const {
    field: { onBlur, disabled, ...field },
    props: { disabled: fallbackDisabled, ...inputProps },
  } = useFieldController(props);

  return (
    <ChipGroupContext value={{ disabled: disabled ?? fallbackDisabled ?? false, onBlur }}>
      <$ChipGroup {...field} {...inputProps} />
    </ChipGroupContext>
  );
};
