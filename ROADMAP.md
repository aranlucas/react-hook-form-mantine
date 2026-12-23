# Roadmap

What a developer using the library can do once each item ships. Breaking changes are marked.

## Next

- Bind `PhoneInput`, `Mentions` and `Cascader` from `@mantine/core` 9.
- Bind `WeekPicker`, `WeekPickerInput`, `QuarterPicker`, `QuarterPickerInput` and `MaskedDateInput` from `@mantine/dates` 9.

## Later

- Skip `@mantine/dates` and `dayjs` when you use no date inputs: date wrappers move to a `react-hook-form-mantine/dates` entry and the peer becomes optional (breaking: date imports change).
