# React Hook Form Mantine

[![CI](https://img.shields.io/github/actions/workflow/status/aranlucas/react-hook-form-mantine/ci.yml?branch=main&label=CI)](https://github.com/aranlucas/react-hook-form-mantine/actions/workflows/ci.yml)
[![Demo](https://img.shields.io/badge/demo-GitHub%20Pages-2ea44f)](https://aranlucas.github.io/react-hook-form-mantine)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

React Hook Form Mantine connects Mantine inputs to React Hook Form. Add `name` and `control` to bind a field's value and validation.

## Install and use

```bash
pnpm add react-hook-form-mantine react-hook-form @mantine/core @mantine/hooks @mantine/dates dayjs
```

The package is ESM and needs Mantine 9 (9.2 or later), React 19 and React Hook Form 7
(7.67.0 or later for `useController`'s `exact` option). `@mantine/hooks` and `dayjs` are
Mantine's own peers. Exact peer ranges are in [`package.json`](package.json).

Load Mantine's styles and wrap your app in `MantineProvider`, as shown in [`example/src/main.tsx`](example/src/main.tsx).

```tsx
import { useForm } from "react-hook-form";
import { TextInput } from "react-hook-form-mantine";

type Profile = { displayName: string };

export function ProfileForm() {
  const { control, handleSubmit } = useForm<Profile>({
    defaultValues: { displayName: "" },
  });

  return (
    <form onSubmit={handleSubmit(console.log)}>
      <TextInput
        name="displayName"
        control={control}
        label="Display name"
        rules={{ required: "Give yourself a name" }}
      />
      <button type="submit">Save profile</button>
    </form>
  );
}
```

Browse the [component demo](https://aranlucas.github.io/react-hook-form-mantine) for props and interactions, or copy the [full form with Zod validation](example/src/App.tsx). The complete export list is [`src/index.ts`](src/index.ts).

## Stop repeating `control`

`bindFields` takes a form's `control` and the inputs you use, and returns those inputs already bound to the form. Each field then needs only a `name`, which your editor completes from the form's values. A name that isn't in the form is a type error.

```tsx
import { useForm } from "react-hook-form";
import { bindFields, NumberInput, TextInput } from "react-hook-form-mantine";

type Profile = { address: { city: string; zip: string }; age: number };

export function ProfileForm() {
  const { control, handleSubmit } = useForm<Profile>({
    defaultValues: { address: { city: "", zip: "" }, age: 18 },
  });
  const Field = bindFields(control, { NumberInput, TextInput });

  return (
    <form onSubmit={handleSubmit(console.log)}>
      <Field.TextInput name="address.city" label="City" />
      <Field.TextInput name="address.zip" label="ZIP code" />
      <Field.NumberInput name="age" label="Age" />
      <button type="submit">Save profile</button>
    </form>
  );
}
```

The same fields with `name` and `control`, which keeps working and mixes freely with bound inputs:

```tsx
<TextInput name="address.city" control={control} label="City" />
<TextInput name="address.zip" control={control} label="ZIP code" />
<NumberInput name="age" control={control} label="Age" />
```

- Call `bindFields` in the component that renders the fields. The same `control` and input always give back the same bound input, so typing never remounts it. A child component can take `control` and call `bindFields` again.
- Pass only the inputs you use: the others, and `@mantine/dates`, stay out of your bundle.
- `rules.validate` and `defaultValue` get the type of the named field.
- Resolvers that change the values' type work: names come from what the user types, not from the parsed result.
- For groups, pass `CheckboxGroup`, `RadioGroup`, `ChipGroup` or `SwitchGroup`, and keep `Checkbox.Item`, `Radio.Item`, `Chip.Item` or `Switch.Item` for the options.
- Your own inputs work too, if they take `name` and `control` like the one below.

The Storybook story "Recipes/bindFields" runs an order form with a list of items.

## Bind your own input

`useFieldController` is the hook every wrapper here uses. Call it with `name`, `control` and your props, spread `field` on the input, and read errors from `fieldState`. Your own `onChange`, `onBlur` and `ref` run alongside React Hook Form's, so the form still tracks the field.

```tsx
import { type FieldValues, type UseControllerProps } from "react-hook-form";
import { useFieldController } from "react-hook-form-mantine";

type NicknameInputProps<T extends FieldValues> = UseControllerProps<T> & { label: string };

function NicknameInput<T extends FieldValues>(props: NicknameInputProps<T>) {
  const { field, fieldState, props: inputProps } = useFieldController(props);
  const { label, ...rest } = inputProps;

  return (
    <label>
      {label}
      <input {...field} value={field.value ?? ""} {...rest} />
      {fieldState.error ? <span role="alert">{fieldState.error.message}</span> : null}
    </label>
  );
}
```

The Storybook story "Recipes/useFieldController" runs this pattern.

## Controller lifecycle

Custom `onChange` and `onBlur` callbacks run alongside React Hook Form's handlers,
so blur still marks the field touched and runs `mode: "onBlur"` validation.
`disabled` is passed to the controller as well as the Mantine control: disabled
field values are omitted from submitted data, following React Hook Form semantics.
Use `readOnly` where supported if a non-editable value should still be submitted.

## Development

Use the Node version in [`.node-version`](.node-version) and the pnpm version in [`package.json`](package.json). On a fresh Linux machine, run `pnpm exec playwright install-deps chromium` after installing dependencies to provision Chromium’s system libraries. GitHub’s Ubuntu runner already supplies the libraries used by the headless tests.

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm exec playwright install --only-shell chromium
pnpm check
```

`pnpm check` runs format check, lint, typecheck, all Vitest projects (once, not watch), build, a `nodenext` typecheck of `dist/index.d.ts`, and the E2E run. It takes about 15 seconds on a warm machine. It does not cover the CI `peer-floor` job (lowest Mantine versions) or the Storybook static build (`pnpm build-storybook`). Use `pnpm test:watch` for watch mode.

`pnpm format` checks formatting; `pnpm format:fix` writes it.

`pnpm test` runs four Vitest projects: `package` (builds and packs the tarball, then type-checks it under `nodenext` and server-renders an input from a temporary consumer project), `unit` (jsdom), `example` (the example app's tests) and `storybook` (headless Chromium interactions and accessibility). The E2E web engine installs its pinned headless browser on first use. Run one project with `pnpm test:unit --run` or `pnpm test:storybook --run`; use `pnpm coverage --project=unit` for unit coverage or `pnpm coverage` for all projects.

## Storybook

`pnpm storybook` starts Storybook through [Portless](https://github.com/vercel-labs/portless); `pnpm --dir example dev` starts the Vite example. Use the URL printed by Portless. Its first run may ask for `sudo` to bind port 443 and trust a local certificate. The Storybook dev server exposes its component manifest and stories at `/mcp`.

`pnpm build-storybook` produces the static site. GitHub Pages serves main's Storybook from the root of `gh-pages`. Non-draft, same-repository PRs get `/pr-preview/pr-<number>/`, linked in a PR comment and removed on close; fork PRs cannot deploy previews.

Storybook's docgen reads prop types through the TypeScript compiler API, which TypeScript 7 doesn't provide. `.pnpmfile.cjs` gives the docgen packages TypeScript 6 while the project compiles with 7.

Licensed under the [MIT License](LICENSE).
