# Roadmap

What a developer using the library can do once each item ships. Breaking changes are marked.

## Known bugs

- Published types fail to resolve under `moduleResolution: "node16"` or `"nodenext"`: the `.d.ts` files import `./X/X` without a `.js` extension ([#105](https://github.com/aranlucas/react-hook-form-mantine/issues/105)).
- A standalone `Radio` bound to a boolean renders unchecked for `true`, stores the string `"true"` when clicked, and stays checked after `reset()`.
- `peerDependencies` allow React Hook Form `^7.43`, but `useController` only accepts `disabled` from 7.46, so on 7.43–7.45 the documented `disabled` handling is not available.

## Now

- Import the package from a project that uses `moduleResolution: "nodenext"` (fixes #105).
- Bind a standalone `Radio` to a boolean field that checks, unchecks and resets correctly.
- Install with a React Hook Form floor that matches what the wrappers call (raise the peer to `^7.46`; breaking for apps on 7.43–7.45).

## Next

- Wrap your own or a third-party input with the same controller logic, through an exported `useFieldController` and a documented recipe.
- Bind `PhoneInput`, `Mentions` and `Cascader` from `@mantine/core` 9.
- Bind `WeekPicker`, `WeekPickerInput`, `QuarterPicker`, `QuarterPickerInput` and `MaskedDateInput` from `@mantine/dates` 9.

## Later

- Skip `@mantine/dates` and `dayjs` when you use no date inputs: date wrappers move to a `react-hook-form-mantine/dates` entry and the peer becomes optional (breaking: date imports change).
