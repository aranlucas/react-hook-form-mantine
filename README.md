# React Hook Form Mantine

[![CI](https://img.shields.io/github/actions/workflow/status/aranlucas/react-hook-form-mantine/ci.yml?branch=main&label=CI)](https://github.com/aranlucas/react-hook-form-mantine/actions/workflows/ci.yml)
[![Demo](https://img.shields.io/badge/demo-GitHub%20Pages-2ea44f)](https://aranlucas.github.io/react-hook-form-mantine)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Connect Mantine inputs to React Hook Form by passing `name` and `control`. The wrapper binds each field’s value and validation state.

[Try the components](https://aranlucas.github.io/react-hook-form-mantine/) · [Explore the sample form](example/src/App.tsx) · [Use FormProvider](#use-formprovider)

![A blue thread connects a slider, a checkbox and a toggle.](docs/images/cover.jpg)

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

- Call `bindFields` in the component that renders the fields. The same `control` and input always give back the same bound input, so typing never remounts it. A child component can take `control` and call `bindFields` again.
- Pass only the inputs you use: the others, and `@mantine/dates`, stay out of your bundle.
- For groups, pass `CheckboxGroup`, `RadioGroup`, `ChipGroup` or `SwitchGroup`, and keep `Checkbox.Item`, `Radio.Item`, `Chip.Item` or `Switch.Item` for the options.
- Your own inputs work too, if they take `name` and `control` like the one below.

### Keep typing fast in large forms

`useWatch({ control })` or `watch()` re-renders the component that calls it on every keystroke. Bound inputs skip that render when their props are unchanged. Two things keep it that way:

- Define `rules`, arrays, objects, JSX and handlers outside the component, or memoize them. An inline prop such as `rules={{ required: true }}` or `data={["React", "Vue"]}` is new on every render, so that input redraws each time.
- Call `useWatch` in a small child component that shows the value, so the form itself does not re-render. This also helps inputs that take `control` directly, which do not skip renders.

```tsx
function CityPreview({ control }: { control: Control<Profile> }) {
  return <output>{useWatch({ control, name: "address.city" })}</output>;
}
```

## Use FormProvider

Wrap your form in `FormProvider` when inputs live several components deep. The wrappers read
`control` from the nearest provider. Supply the form type to check field names in each child.

```tsx
import { FormProvider, useForm } from "react-hook-form";
import { TextInput } from "react-hook-form-mantine";

type Profile = { contact: { name: string } };

function ContactFields() {
  return <TextInput<Profile> name="contact.name" label="Display name" />;
}

export function EditProfile() {
  const form = useForm<Profile>({ defaultValues: { contact: { name: "Ada" } } });

  return (
    <FormProvider {...form}>
      <form onSubmit={form.handleSubmit((values) => form.reset(values))}>
        <ContactFields />
        <button type="submit">Save changes</button>
        <button type="button" onClick={() => form.reset()}>
          Discard edits
        </button>
      </form>
    </FormProvider>
  );
}
```

Give every controlled field a default value so `reset()` can restore it. This example saves in
memory. For a server-backed form, call `reset(savedProfile)` after the save succeeds. Those
values become the new defaults for the next discard.

[Try save and reset in Storybook](https://aranlucas.github.io/react-hook-form-mantine/?path=/story/recipes-formprovider--edit-profile) · [View the tested example](src/recipes/FormProvider.stories.tsx)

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

## Behavior

Custom `onChange` and `onBlur` callbacks run alongside React Hook Form's handlers,
so blur still marks the field touched and runs `mode: "onBlur"` validation.
`disabled` is passed to the controller as well as the Mantine control: disabled
field values are omitted from submitted data, following React Hook Form semantics.
Use `readOnly` where supported if a non-editable value should still be submitted.

## Development

Use the Node version in [`.node-version`](.node-version). On a fresh Linux machine, also run `pnpm exec playwright install-deps chromium`.

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm exec playwright install --only-shell chromium
pnpm check
```

`pnpm storybook` starts Storybook at the URL [Portless](https://github.com/vercel-labs/portless) prints. Its first run may ask for `sudo` to bind port 443 and trust a local certificate.

Licensed under the [MIT License](LICENSE).
