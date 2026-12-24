import { createRef, StrictMode } from "react";
import { MantineProvider } from "@mantine/core";
import { type FieldValues, FormProvider, useForm, useWatch } from "react-hook-form";
import { bindFields, TextInput, type TextInputProps } from "@/index";
import { render, screen, userEvent } from "@test/test-utils";

type Profile = { name: string };

type ProfileFormProps = { label: string; onSubmit: (values: Profile) => void };

function ProfileForm({ label, onSubmit }: ProfileFormProps) {
  const { control, handleSubmit } = useForm<Profile>({ defaultValues: { name: "" } });
  const name = useWatch({ control, name: "name" });
  const Field = bindFields(control, { TextInput });

  return (
    <form
      onSubmit={(event) => {
        handleSubmit((values) => onSubmit(values))(event).catch(console.error);
      }}
    >
      <Field.TextInput name="name" label={label} />
      <button type="submit">Save {name}</button>
    </form>
  );
}

test("typing keeps the same focused input while the form re-renders", async () => {
  render(
    <StrictMode>
      <MantineProvider env="test">
        <ProfileForm label="Name" onSubmit={vi.fn()} />
      </MantineProvider>
    </StrictMode>,
  );
  const input = screen.getByRole("textbox", { name: "Name" });

  await userEvent.type(input, "Ada");

  expect(screen.getByRole("button", { name: "Save Ada" })).toBeInTheDocument();
  expect(screen.getByRole("textbox", { name: "Name" })).toBe(input);
  expect(input).toHaveFocus();
});

test("typing in one field does not redraw the others when the form re-renders", async () => {
  const onRender = vi.fn();

  function TrackedInput<T extends FieldValues>(props: TextInputProps<T>) {
    onRender(props.name);

    return <TextInput {...props} />;
  }

  function Page() {
    const { control } = useForm({ defaultValues: { first: "", last: "" } });
    const first = useWatch({ control, name: "first" });
    const Field = bindFields(control, { TrackedInput });

    return (
      <MantineProvider env="test">
        <Field.TrackedInput name="first" label="First" />
        <Field.TrackedInput name="last" label="Last" />
        <output>{first}</output>
      </MantineProvider>
    );
  }

  render(<Page />);
  onRender.mockClear();

  await userEvent.type(screen.getByRole("textbox", { name: "First" }), "Ada");

  expect(screen.getByRole("status")).toHaveTextContent("Ada");
  expect(onRender).not.toHaveBeenCalledWith("last");
});

test("each form gets its own values, even inside another form's provider", async () => {
  const saveFirst = vi.fn();
  const saveSecond = vi.fn();

  function Page() {
    const outer = useForm<Profile>({ defaultValues: { name: "outer" } });

    return (
      <MantineProvider env="test">
        <FormProvider {...outer}>
          <ProfileForm label="First" onSubmit={saveFirst} />
          <ProfileForm label="Second" onSubmit={saveSecond} />
        </FormProvider>
      </MantineProvider>
    );
  }

  render(<Page />);

  await userEvent.type(screen.getByRole("textbox", { name: "First" }), "Ada");
  await userEvent.type(screen.getByRole("textbox", { name: "Second" }), "Grace");
  await userEvent.click(screen.getByRole("button", { name: "Save Ada" }));
  await userEvent.click(screen.getByRole("button", { name: "Save Grace" }));

  expect(saveFirst).toHaveBeenCalledExactlyOnceWith({ name: "Ada" });
  expect(saveSecond).toHaveBeenCalledExactlyOnceWith({ name: "Grace" });
});

test("runs the caller's onChange and ref alongside the form's", async () => {
  const onChange = vi.fn();
  const ref = createRef<HTMLInputElement>();

  function Page() {
    const { control } = useForm<Profile>({ defaultValues: { name: "" } });
    const Field = bindFields(control, { TextInput });

    return (
      <MantineProvider env="test">
        <Field.TextInput name="name" label="Name" ref={ref} onChange={onChange} />
      </MantineProvider>
    );
  }

  render(<Page />);
  const input = screen.getByRole("textbox", { name: "Name" });

  await userEvent.type(input, "Ada");

  expect(input).toHaveValue("Ada");
  expect(onChange).toHaveBeenCalledTimes(3);
  expect(ref.current).toBe(input);
});
