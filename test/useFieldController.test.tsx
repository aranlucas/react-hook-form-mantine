import { act, renderWithForm, screen, userEvent, waitFor } from "@test/test-utils";
import { type FieldValues, type UseControllerProps } from "react-hook-form";
import { useFieldController } from "@/index";

type CustomInputProps<T extends FieldValues> = UseControllerProps<T> & {
  label: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
};

// A third-party input that is not a wrapper in this package, bound the way the README shows.
function CustomInput<T extends FieldValues>(props: CustomInputProps<T>) {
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

describe("useFieldController (public export)", () => {
  it("binds a custom input's value to the form in both directions", async () => {
    const user = userEvent.setup();

    const { form } = renderWithForm(<CustomInput name="test" label="Name" />, {
      defaultValues: { test: "Ada" },
    });

    expect(screen.getByLabelText("Name")).toHaveValue("Ada");

    await user.type(screen.getByLabelText("Name"), " Lovelace");
    expect(form.getValues("test")).toBe("Ada Lovelace");

    act(() => {
      form.setValue("test", "Grace");
    });
    await waitFor(() => {
      expect(screen.getByLabelText("Name")).toHaveValue("Grace");
    });
  });

  it("runs the caller's onChange and onBlur alongside the form's handlers", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onBlur = vi.fn();

    const { form } = renderWithForm(
      <CustomInput name="test" label="Name" onChange={onChange} onBlur={onBlur} />,
      { defaultValues: { test: "" }, mode: "onBlur" },
    );

    await user.type(screen.getByLabelText("Name"), "Al");
    await user.tab();

    expect(onChange).toHaveBeenCalledTimes(2);
    expect(onBlur).toHaveBeenCalledOnce();
    expect(form.getFieldState("test").isTouched).toBe(true);
  });

  it("reports validation errors through fieldState", async () => {
    const user = userEvent.setup();
    renderWithForm(
      <CustomInput name="test" label="Name" rules={{ required: "Name is required" }} />,
      { defaultValues: { test: "" }, mode: "onBlur" },
    );

    await user.click(screen.getByLabelText("Name"));
    await user.tab();

    expect(await screen.findByRole("alert")).toHaveTextContent("Name is required");
  });
});
