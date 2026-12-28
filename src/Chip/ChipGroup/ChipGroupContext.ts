import { createContext, type FocusEventHandler } from "react";

type ChipGroupContextValue = {
  disabled: boolean;
  onBlur: FocusEventHandler<HTMLInputElement>;
};

// Mantine's ChipGroup renders no element, so its items handle disabled state and blur.
export const ChipGroupContext = createContext<ChipGroupContextValue | null>(null);
