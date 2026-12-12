import { createContext } from "react";

// Mantine's ChipGroup shares selection with its items, but does not propagate disabled.
export const ChipGroupDisabledContext = createContext(false);
