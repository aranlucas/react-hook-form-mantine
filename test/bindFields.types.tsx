import type { ComponentProps } from "react";
import { TextInput as MantineTextInput } from "@mantine/core";
import {
  type Control,
  type FieldPath,
  type FieldValues,
  type Resolver,
  type UseControllerProps,
  useFieldArray,
  useForm,
} from "react-hook-form";
import {
  bindFields,
  CheckboxGroup,
  DatePickerInput,
  FileInput,
  NumberInput,
  Select,
  TextInput,
  useFieldController,
} from "@/index";

type Order = {
  address: { city: string };
  quantity: number;
  tags: string[];
  receipt: File | null;
  items: { sku: string }[];
};

// Checked by the repository typecheck: every @ts-expect-error fails it if the line compiles.
export function NameContract() {
  const { control } = useForm<Order>();
  const { fields } = useFieldArray({ control, name: "items" });
  const Field = bindFields(control, { CheckboxGroup, NumberInput, Select, TextInput });

  return (
    <>
      <Field.TextInput name="address.city" label="City" />
      <Field.NumberInput name="quantity" min={1} />
      <Field.CheckboxGroup name="tags">{null}</Field.CheckboxGroup>
      {fields.map((item, index) => (
        <Field.TextInput key={item.id} name={`items.${index}.sku`} />
      ))}

      {/* @ts-expect-error "address.town" is not a field of the form. */}
      <Field.TextInput name="address.town" />
      {/* @ts-expect-error "name" is not a field of an item. */}
      <Field.TextInput name="items.0.name" />
      {/* @ts-expect-error `name` is required. */}
      <Field.TextInput label="City" />
      {/* @ts-expect-error The control is already bound. */}
      <Field.TextInput name="address.city" control={control} />
      {/* @ts-expect-error A misspelled Mantine prop is still an error. */}
      <Field.TextInput name="address.city" lable="City" />
      {/* @ts-expect-error DatePickerInput was not passed to bindFields. */}
      <Field.DatePickerInput name="address.city" />
    </>
  );
}

export function ValueContract() {
  const { control } = useForm<Order>();
  const Field = bindFields(control, { FileInput, TextInput });

  return (
    <>
      <Field.TextInput
        name="address.city"
        defaultValue="Lima"
        rules={{ validate: (city) => city.trim().length > 0 }}
        onChange={(event) => event.currentTarget.value.trim()}
      />
      {/* @ts-expect-error The default value has to match the named field. */}
      <Field.TextInput name="address.city" defaultValue={3} />
      <Field.FileInput name="receipt" onChange={(file) => file?.slice()} />
      <Field.FileInput multiple name="receipt" onChange={(files) => files.map((f) => f.name)} />
    </>
  );
}

type Typed = { quantity: string; shipping: { day: string | null } };

type Parsed = { total: number };

type TransformedProps = { resolver: Resolver<Typed, unknown, Parsed> };

// The names come from what the user types, not from what the resolver returns.
export function TransformedContract({ resolver }: TransformedProps) {
  const { control } = useForm({ resolver });
  const Field = bindFields(control, { DatePickerInput, TextInput });

  return (
    <>
      <Field.TextInput name="quantity" rules={{ validate: (value) => value.trim() !== "" }} />
      <Field.DatePickerInput name="shipping.day" />
      {/* @ts-expect-error "total" only exists after the resolver runs. */}
      <Field.TextInput name="total" />
    </>
  );
}

type CodeInputProps<T extends FieldValues> = UseControllerProps<T> & { digits: number };

function CodeInput<T extends FieldValues>(props: CodeInputProps<T>) {
  const { field, props: inputProps } = useFieldController(props);

  return <input {...field} maxLength={inputProps.digits} />;
}

type OtherForm = { email: string };

function OtherFormInput(props: UseControllerProps<OtherForm>) {
  return <TextInput {...props} />;
}

export function ComponentContract() {
  const { control } = useForm<Order>();
  const Field = bindFields(control, { CodeInput });
  const props: ComponentProps<typeof Field.CodeInput> = { name: "address.city", digits: 4 };

  // @ts-expect-error Mantine's own input ignores `control`, so it would never reach the form.
  bindFields(control, { MantineTextInput });
  // @ts-expect-error This input only accepts another form's control.
  bindFields(control, { OtherFormInput });

  return (
    <>
      <Field.CodeInput {...props} />
      {/* @ts-expect-error The input's own required props stay required. */}
      <Field.CodeInput name="address.city" />
    </>
  );
}

type ReusableProps<T extends FieldValues> = { control: Control<T>; name: FieldPath<T> };

// A reusable section does not know the form's type yet.
export function GenericContract<T extends FieldValues>({ control, name }: ReusableProps<T>) {
  const Field = bindFields(control, { FileInput, TextInput });

  return <Field.TextInput name={name} label="Any field" />;
}
