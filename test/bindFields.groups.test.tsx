import { MantineProvider } from "@mantine/core";
import { useForm, useWatch } from "react-hook-form";
import {
  bindFields,
  Checkbox,
  CheckboxGroup,
  Chip,
  ChipGroup,
  Radio,
  RadioGroup,
  Switch,
  SwitchGroup,
} from "@/index";
import { render, renderHook, screen, userEvent } from "@test/test-utils";

test("nested groups reuse named bindings and items stay unbound", () => {
  const { result } = renderHook(() => useForm());
  const { control } = result.current;
  const Field = bindFields(control, { Checkbox, Chip, Radio, Switch });
  const groups = bindFields(control, { CheckboxGroup, ChipGroup, RadioGroup, SwitchGroup });

  expect(Field.Checkbox.Group).toBe(groups.CheckboxGroup);
  expect(Field.Chip.Group).toBe(groups.ChipGroup);
  expect(Field.Radio.Group).toBe(groups.RadioGroup);
  expect(Field.Switch.Group).toBe(groups.SwitchGroup);
  expect(Field.Checkbox.Item).toBe(Checkbox.Item);
  expect(Field.Chip.Item).toBe(Chip.Item);
  expect(Field.Radio.Item).toBe(Radio.Item);
  expect(Field.Switch.Item).toBe(Switch.Item);
});

type OrderValues = { extras: string[]; size: string; color: string; alerts: string[] };

test("bound groups keep focus across renders and submit their selections without a FormProvider", async () => {
  const save = vi.fn<(values: OrderValues) => void>();

  function Order() {
    const { control, handleSubmit } = useForm<OrderValues>({
      defaultValues: { extras: [], size: "", color: "", alerts: [] },
    });

    const extras = useWatch({ control, name: "extras" });
    const Field = bindFields(control, { Checkbox, Chip, Radio, Switch });

    return (
      <form
        onSubmit={(event) => {
          handleSubmit((values) => save(values))(event).catch(console.error);
        }}
      >
        <Field.Checkbox.Group name="extras">
          <Field.Checkbox.Item value="gift" label="Gift wrap" />
        </Field.Checkbox.Group>
        <Field.Radio.Group name="size">
          <Field.Radio.Item value="large" label="Large" />
        </Field.Radio.Group>
        <Field.Chip.Group name="color">
          <Field.Chip.Item value="blue">Blue</Field.Chip.Item>
        </Field.Chip.Group>
        <Field.Switch.Group name="alerts">
          <Field.Switch.Item value="email" label="Email" />
        </Field.Switch.Group>
        <button type="submit">Save ({extras.length})</button>
      </form>
    );
  }

  render(<Order />, { wrapper: MantineProvider });
  const gift = screen.getByRole("checkbox", { name: "Gift wrap" });
  await userEvent.click(gift);
  expect(screen.getByRole("button", { name: "Save (1)" })).toBeInTheDocument();
  expect(gift).toHaveFocus();

  await userEvent.click(screen.getByLabelText("Large"));
  await userEvent.click(screen.getByText("Blue"));
  await userEvent.click(screen.getByLabelText("Email"));
  await userEvent.click(screen.getByRole("button"));

  expect(save).toHaveBeenCalledExactlyOnceWith({
    extras: ["gift"],
    size: "large",
    color: "blue",
    alerts: ["email"],
  });
});
