import { type ComponentType, type Ref, type FocusEvent, type ReactElement, createRef } from "react";
import { vi } from "vitest";
import * as fields from "@/index";
import {
  AlphaSlider,
  Checkbox,
  CheckboxGroup,
  ColorInput,
  DateInput,
  DatePicker,
  DatePickerInput,
  DateTimePicker,
  HueSlider,
  InlineDateTimePicker,
  JsonInput,
  MaskInput,
  MonthPicker,
  MonthPickerInput,
  PasswordInput,
  Select,
  Slider,
  Switch,
  SwitchGroup,
  TagsInput,
  Textarea,
  TextInput,
  TimeInput,
  TimePicker,
  TreeSelect,
  YearPicker,
  YearPickerInput,
} from "@/index";
import { act, fireEvent, renderWithForm, screen, userEvent, waitFor } from "@test/test-utils";

type TestValues = { test: string | string[] | number | boolean | null };

type ControlProps = {
  name: "test";
  disabled?: boolean;
  onBlur?: (event: FocusEvent<HTMLElement>) => void;
  rules?: { validate: () => string };
};

type ControlCase = {
  label: string;
  initial: TestValues["test"];
  role: string;
  renderInput: (props: ControlProps) => ReactElement;
};

type DisabledFieldProps = { name: string; disabled?: boolean };

type RefFieldProps = { name: string; ref: Ref<HTMLElement> };

const controls: ControlCase[] = [
  { label: "text", renderInput: (props) => <TextInput {...props} />, initial: "", role: "textbox" },
  {
    label: "select",
    renderInput: (props) => <Select {...props} data={["A", "B"]} />,
    initial: "",
    role: "combobox",
  },
  {
    label: "checkbox",
    renderInput: (props) => <Checkbox {...props} />,
    initial: false,
    role: "checkbox",
  },
  {
    label: "checkbox group",
    renderInput: (props) => (
      <CheckboxGroup {...props}>
        <Checkbox.Item value="a" label="A" />
      </CheckboxGroup>
    ),
    initial: [],
    role: "checkbox",
  },
  { label: "slider", renderInput: (props) => <Slider {...props} />, initial: 0, role: "slider" },
  {
    label: "date",
    renderInput: (props) => <DateInput {...props} />,
    initial: null,
    role: "textbox",
  },
];

describe("controller lifecycle contracts", () => {
  it.each(controls)(
    "$label composes custom blur with touched state and validation",
    async ({ renderInput, initial, role }) => {
      const onBlur = vi.fn<(event: FocusEvent<HTMLElement>) => void>();

      const { form } = renderWithForm(
        renderInput({ name: "test", onBlur, rules: { validate: () => "Invalid value" } }),
        { defaultValues: { test: initial }, mode: "onBlur" },
      );

      const input = screen.getByRole(role);
      fireEvent.blur(input);
      await waitFor(() => {
        expect(form.getFieldState("test").isTouched).toBe(true);
        expect(form.getFieldState("test").error?.message).toBe("Invalid value");
      });
      expect(onBlur).toHaveBeenCalledTimes(1);
      expect(onBlur.mock.calls[0][0].target).toBe(input);
    },
  );

  it.each(controls)(
    "$label omits disabled values from submission and restores them when enabled",
    async ({ renderInput, initial }) => {
      const onSubmit = vi.fn<(data: TestValues) => void>();

      const { form, rerender } = renderWithForm(renderInput({ name: "test", disabled: true }), {
        defaultValues: { test: initial },
      });

      await act(async () => {
        await form.handleSubmit(onSubmit)();
      });
      expect(onSubmit.mock.calls[0][0].test).toBeUndefined();
      rerender(renderInput({ name: "test", disabled: false }));
      await act(async () => {
        await form.handleSubmit(onSubmit)();
      });
      expect(onSubmit.mock.calls[1][0].test).toEqual(initial);
    },
  );

  it("preserves the existing CheckboxGroup external value contract", async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();

    const group = (value: string[]) => (
      <CheckboxGroup name="test" value={value} onChange={onChange}>
        <Checkbox.Item value="a" label="A" />
        <Checkbox.Item value="b" label="B" />
      </CheckboxGroup>
    );

    const { form, rerender } = renderWithForm(group(["b"]), {
      defaultValues: { test: ["a"] },
    });

    expect(screen.getByRole("checkbox", { name: "A" })).not.toBeChecked();
    expect(screen.getByRole("checkbox", { name: "B" })).toBeChecked();
    await user.click(screen.getByRole("checkbox", { name: "A" }));
    expect(onChange).toHaveBeenCalledWith(["b", "a"]);
    expect(form.getValues("test")).toEqual(["b", "a"]);
    rerender(group(["a"]));
    expect(screen.getByRole("checkbox", { name: "A" })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: "B" })).not.toBeChecked();
  });

  it("form-level disabled takes precedence over disabled={false} on individual fields", () => {
    renderWithForm(
      <>
        <CheckboxGroup name="options" disabled={false}>
          <Checkbox.Item value="a" label="A" />
        </CheckboxGroup>
        <DateInput name="date" disabled={false} />
      </>,
      { defaultValues: { options: ["a"], date: "2026-01-15" }, disabled: true },
    );
    expect(screen.getByRole("checkbox")).toBeDisabled();
    expect(screen.getByRole("textbox")).toBeDisabled();
  });

  it("inherits form-level disabled state when the input omits disabled", async () => {
    const onSubmit = vi.fn<(data: TestValues) => void>();

    const { form } = renderWithForm(<TextInput name="test" />, {
      defaultValues: { test: "saved" },
      disabled: true,
    });

    expect(screen.getByRole("textbox")).toBeDisabled();
    await act(async () => {
      await form.handleSubmit(onSubmit)();
    });
    expect(onSubmit.mock.calls[0][0].test).toBeUndefined();
  });

  it("preserves custom change events, reset, focus on error, and unregister", async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();

    const { form, rerender } = renderWithForm(
      <TextInput
        name="test"
        onChange={onChange}
        shouldUnregister
        rules={{ required: "Required" }}
      />,
      { defaultValues: { test: "" } },
    );

    const input = screen.getByRole("textbox");
    await user.type(input, "saved");
    expect(onChange).toHaveBeenCalledTimes(5);
    expect(form.getValues("test")).toBe("saved");
    act(() => form.reset({ test: "reset" }));
    expect(input).toHaveValue("reset");
    act(() => form.reset({ test: "" }));
    input.blur();
    await act(async () => {
      await form.trigger("test", { shouldFocus: true });
    });
    expect(input).toHaveFocus();
    rerender(null);
    expect(form.getValues()).toEqual({});
  });

  // ChipGroup renders no element for a ref; TextInput has both ref-merging tests below.
  // useFieldController and bindFields are not components; the wrappers' ref tests exercise the hook.
  const refTargets = Object.entries(fields).filter(
    ([key]) =>
      key !== "ChipGroup" &&
      key !== "TextInput" &&
      key !== "useFieldController" &&
      key !== "bindFields",
  );

  const requiredProps = {
    AlphaSlider: { color: "#fff" },
    MaskInput: { mask: "999" },
    SegmentedControl: { data: ["a"] },
    TreeSelect: { data: [] },
  };

  it.each(refTargets)("%s forwards a user ref to its element", (key, Field) => {
    const userRef = createRef<HTMLElement>();
    const extra = Object.entries(requiredProps).find(([name]) => name === key)?.[1];
    // SAFETY: every export of the index is a field wrapper that accepts a name and a ref.
    const Component = Field as ComponentType<RefFieldProps>;

    renderWithForm(<Component name="test" ref={userRef} {...extra} />);
    expect(userRef.current).toBeInstanceOf(HTMLElement);
  });

  it("merges a user object ref with the controller ref", async () => {
    const userRef = createRef<HTMLInputElement>();

    const { form } = renderWithForm(
      <TextInput name="test" ref={userRef} rules={{ required: "Required" }} />,
      { defaultValues: { test: "" } },
    );

    const input = screen.getByRole("textbox");
    expect(userRef.current).toBe(input);
    await act(async () => {
      await form.trigger("test", { shouldFocus: true });
    });
    expect(input).toHaveFocus();
  });

  it("merges a user callback ref with the controller ref", async () => {
    const userRef = vi.fn();

    const { form } = renderWithForm(
      <TextInput name="test" ref={userRef} rules={{ required: "Required" }} />,
      { defaultValues: { test: "" } },
    );

    const input = screen.getByRole("textbox");
    expect(userRef).toHaveBeenCalledWith(input);
    await act(async () => {
      await form.trigger("test", { shouldFocus: true });
    });
    expect(input).toHaveFocus();
  });

  it("preserves both Select onChange arguments and controller value", async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();

    const { form } = renderWithForm(
      <Select
        name="test"
        data={[{ value: "a", label: "A" }]}
        onChange={onChange}
        comboboxProps={{ transitionProps: { duration: 0 }, hideDetached: false }}
      />,
      { defaultValues: { test: null } },
    );

    await user.click(screen.getByRole("combobox"));
    await user.click(await screen.findByRole("option", { name: "A" }));
    expect(form.getValues("test")).toBe("a");
    expect(onChange).toHaveBeenCalledWith("a", expect.objectContaining({ value: "a", label: "A" }));
  });
});

// Each wrapper passes the form's error to its Mantine input, which renders it as text.
type ErrorCase = {
  name: string;
  label: string;
  message?: string;
  initial: TestValues["test"];
  element: ReactElement;
};

const errorCases: ErrorCase[] = [
  {
    name: "ColorInput",
    label: "Color",
    initial: "",
    element: <ColorInput name="test" label="Color" />,
  },
  {
    name: "DateInput",
    label: "Date",
    initial: null,
    element: <DateInput name="test" label="Date" />,
  },
  {
    name: "DatePickerInput",
    label: "Date",
    initial: null,
    element: <DatePickerInput name="test" label="Date" />,
  },
  {
    name: "DateTimePicker",
    label: "DateTime",
    initial: null,
    element: <DateTimePicker name="test" label="DateTime" />,
  },
  {
    name: "JsonInput",
    label: "JSON",
    message: "Invalid",
    initial: "",
    element: <JsonInput name="test" label="JSON" />,
  },
  {
    name: "MaskInput",
    label: "Phone",
    initial: "",
    element: <MaskInput name="test" label="Phone" mask="***-***-****" />,
  },
  {
    name: "MonthPickerInput",
    label: "Month",
    initial: null,
    element: <MonthPickerInput name="test" label="Month" />,
  },
  {
    name: "Switch",
    label: "Enable",
    initial: false,
    element: <Switch name="test" label="Enable" />,
  },
  {
    name: "SwitchGroup",
    label: "Options",
    initial: [],
    element: (
      <SwitchGroup name="test" label="Options">
        {null}
      </SwitchGroup>
    ),
  },
  {
    name: "TagsInput",
    label: "Tags",
    initial: [],
    element: <TagsInput name="test" label="Tags" data={[]} />,
  },
  {
    name: "TimeInput",
    label: "Time",
    initial: "",
    element: <TimeInput name="test" label="Time" />,
  },
  {
    name: "TimePicker",
    label: "Time",
    initial: null,
    element: <TimePicker name="test" label="Time" />,
  },
  {
    name: "TreeSelect",
    label: "Category",
    initial: "",
    element: <TreeSelect name="test" label="Category" data={[]} />,
  },
  {
    name: "YearPickerInput",
    label: "Year",
    initial: null,
    element: <YearPickerInput name="test" label="Year" />,
  },
];

describe("form errors", () => {
  it.each(errorCases)(
    "$name displays the form error under its label",
    async ({ label, message = "Required", initial, element }) => {
      const { form } = renderWithForm(element, { defaultValues: { test: initial } });

      expect(screen.getByText(label)).toBeInTheDocument();

      act(() => {
        form.setError("test", { message });
      });
      await waitFor(() => {
        expect(screen.getByText(message)).toBeInTheDocument();
      });
    },
  );
});

describe("errors without a message", () => {
  it.each([
    { name: "TextInput", element: <TextInput name="test" rules={{ required: true }} /> },
    { name: "DateInput", element: <DateInput name="test" rules={{ required: true }} /> },
    { name: "Select", element: <Select name="test" data={["A"]} rules={{ required: true }} /> },
  ])("$name is marked invalid until the error clears", async ({ element }) => {
    const { form, container } = renderWithForm(element, { defaultValues: { test: null } });
    const input = container.querySelector("input:not([type=hidden])");

    expect(input).not.toHaveAttribute("aria-invalid", "true");
    await act(async () => {
      await form.trigger("test");
    });
    expect(input).toHaveAttribute("aria-invalid", "true");
    act(() => form.clearErrors("test"));
    expect(input).not.toHaveAttribute("aria-invalid", "true");
  });
});

function hasInertControl(container: HTMLElement) {
  return container.querySelector("[inert] button, [role=slider][inert]") !== null;
}

// Mantine gives these no disabled state, and a disabled field's value is left out of the submission.
describe("inline controls without a Mantine disabled state", () => {
  const inlineControls = [
    { name: "AlphaSlider", Field: AlphaSlider, initial: 0.5, extra: { color: "#fff" } },
    { name: "DatePicker", Field: DatePicker, initial: "2026-01-15" },
    { name: "HueSlider", Field: HueSlider, initial: 200 },
    { name: "InlineDateTimePicker", Field: InlineDateTimePicker, initial: "2026-01-15 10:00:00" },
    { name: "MonthPicker", Field: MonthPicker, initial: "2026-01-01" },
    { name: "YearPicker", Field: YearPicker, initial: "2026-01-01" },
  ];

  it.each(inlineControls)(
    "$name takes no input while disabled by the field or the form",
    ({ Field, initial, extra }) => {
      // SAFETY: every case is a field wrapper that accepts a name and disabled.
      const Component = Field as ComponentType<DisabledFieldProps>;

      const defaultValues = { test: initial };

      const field = renderWithForm(<Component name="test" disabled {...extra} />, {
        defaultValues,
      });

      expect(hasInertControl(field.container)).toBe(true);
      field.rerender(<Component name="test" {...extra} />);
      expect(hasInertControl(field.container)).toBe(false);

      const form = renderWithForm(<Component name="test" {...extra} />, {
        defaultValues,
        disabled: true,
      });

      expect(hasInertControl(form.container)).toBe(true);
    },
  );
});

type TypingCase = { name: string; element: ReactElement; input: () => HTMLElement };

const typingCases: TypingCase[] = [
  {
    name: "ColorInput",
    element: <ColorInput name="test" label="Label" />,
    input: () => screen.getByRole("textbox"),
  },
  {
    name: "JsonInput",
    element: <JsonInput name="test" label="Label" />,
    input: () => screen.getByRole("textbox"),
  },
  {
    name: "PasswordInput",
    element: <PasswordInput name="test" label="Label" />,
    input: () => screen.getByLabelText("Label"),
  },
  {
    name: "Textarea",
    element: <Textarea name="test" label="Label" />,
    input: () => screen.getByRole("textbox"),
  },
];

describe("typed text", () => {
  it.each(typingCases)("$name writes typed text to the form value", async ({ element, input }) => {
    const user = userEvent.setup();
    const { form } = renderWithForm(element, { defaultValues: { test: "" } });

    await user.type(input(), "Hello");
    expect(form.getValues("test")).toBe("Hello");
  });
});

type PickerCase = { name: string; element: ReactElement; cell: string; expected: string };

const pickerCases: PickerCase[] = [
  {
    name: "DatePickerInput",
    element: <DatePickerInput name="test" label="Label" defaultDate="2024-01-01" />,
    cell: "15",
    expected: "2024-01-15",
  },
  {
    name: "DateTimePicker",
    element: (
      <DateTimePicker name="test" label="Label" defaultDate="2024-01-01" defaultTimeValue="00:00" />
    ),
    cell: "15",
    expected: "2024-01-15 00:00:00",
  },
  {
    name: "MonthPickerInput",
    element: <MonthPickerInput name="test" label="Label" defaultDate="2024-01-01" />,
    cell: "Jul",
    expected: "2024-07-01",
  },
  {
    name: "YearPickerInput",
    element: <YearPickerInput name="test" label="Label" defaultDate="2024-01-01" />,
    cell: "2026",
    expected: "2026-01-01",
  },
];

describe("popover pickers", () => {
  it.each(pickerCases)(
    "$name stores the clicked cell in the form",
    async ({ element, cell, expected }) => {
      const user = userEvent.setup();
      const { form } = renderWithForm(element, { defaultValues: { test: null } });

      await user.click(screen.getByLabelText("Label"));
      await waitFor(() => expect(screen.getByText(cell)).toBeInTheDocument());
      await user.click(screen.getByText(cell));
      expect(form.getValues("test")).toBe(expected);
    },
  );
});
