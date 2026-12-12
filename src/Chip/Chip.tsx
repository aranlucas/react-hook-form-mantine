import { useContext } from "react";
import { ChipGroupDisabledContext } from "./ChipGroup/ChipGroupDisabledContext";
import { useFieldController } from "../internal/useFieldController";
import { type UseControllerProps, type FieldValues } from "react-hook-form";
import {
  factory,
  type ChipFactory,
  type ChipProps as $ChipProps,
  Chip as $Chip,
} from "@mantine/core";
import { ChipGroup } from "./ChipGroup/ChipGroup";

export type ChipProps<T extends FieldValues> = UseControllerProps<T> &
  Omit<$ChipProps, "value" | "defaultValue">;

/** Standalone chip input with react-hook-form controller. For use inside `ChipGroup`, use `Chip.Item` to avoid double controller registration. */
export const Chip = <T extends FieldValues>(props: ChipProps<T>) => {
  const {
    field: { value, ...field },
    props: inputProps,
  } = useFieldController(props);

  return <$Chip checked={value} {...field} {...inputProps} />;
};

Chip.Group = ChipGroup;

const ChipItem = factory<ChipFactory>((props) => {
  const groupDisabled = useContext(ChipGroupDisabledContext);

  return <$Chip {...props} disabled={groupDisabled ? true : props.disabled} />;
});

ChipItem.classes = $Chip.classes;

ChipItem.varsResolver = $Chip.varsResolver;

ChipItem.Group = $Chip.Group;

Chip.Item = ChipItem;
