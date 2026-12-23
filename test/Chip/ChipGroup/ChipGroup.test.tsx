import { useState } from "react";
import { MantineProvider } from "@mantine/core";
import { useForm } from "react-hook-form";
import { vi } from "vitest";
import { act, render, screen, renderWithForm, userEvent } from "@test/test-utils";
import { ChipGroup } from "@/Chip/ChipGroup/ChipGroup";
import { Chip } from "@/Chip/Chip";

describe("ChipGroup", () => {
  it("selects value on click", async () => {
    const user = userEvent.setup();

    const { form } = renderWithForm(
      <ChipGroup name="test">
        <Chip.Item value="a">A</Chip.Item>
        <Chip.Item value="b">B</Chip.Item>
      </ChipGroup>,
      { defaultValues: { test: "" } },
    );

    expect(screen.getByText("B")).toBeInTheDocument();
    await user.click(screen.getByText("A"));
    expect(form.getValues("test")).toBe("a");
  });

  it("blocks chip changes during submission and keeps the reset selection when enabled", async () => {
    const user = userEvent.setup();
    const save = Promise.withResolvers<void>();
    const onChange = vi.fn();

    function ChipForm() {
      const [saving, setSaving] = useState(false);

      const { control, handleSubmit, reset } = useForm({
        defaultValues: { choice: "a" },
        disabled: saving,
      });

      const submit = handleSubmit(async () => {
        setSaving(true);
        await save.promise;
        setSaving(false);
      });

      return (
        <form
          onSubmit={(event) => {
            submit(event).catch(() => {});
          }}
        >
          <ChipGroup control={control} name="choice" disabled={false} onChange={onChange}>
            <Chip.Item value="a" disabled={false}>
              A
            </Chip.Item>
            <Chip.Item value="b">B</Chip.Item>
            <Chip.Item value="c" disabled>
              C
            </Chip.Item>
          </ChipGroup>
          <button type="submit">Save</button>
          <button type="button" onClick={() => reset({ choice: "b" })}>
            Reset
          </button>
        </form>
      );
    }

    render(<ChipForm />, { wrapper: MantineProvider });
    const a = screen.getByRole("radio", { name: "A" });
    const b = screen.getByRole("radio", { name: "B" });

    expect(a).toBeChecked();
    await user.click(screen.getByText("Save"));
    await user.click(screen.getByText("B"));
    expect(onChange).not.toHaveBeenCalled();
    expect(a).toBeChecked();
    expect(b).toBeDisabled();

    await user.click(screen.getByText("Reset"));
    expect(b).toBeChecked();
    expect(a).toBeDisabled();
    await user.click(screen.getByText("A"));
    expect(onChange).not.toHaveBeenCalled();

    await act(() => {
      save.resolve();

      return save.promise;
    });
    expect(b).toBeChecked();
    expect(screen.getByRole("radio", { name: "C" })).toBeDisabled();
    await user.click(screen.getByText("A"));
    expect(onChange).toHaveBeenCalledWith("a");
    expect(a).toBeChecked();
  });

  it("disables nested items in a multiple group without disabling sibling groups", () => {
    renderWithForm(
      <>
        <Chip.Group name="locked" multiple disabled>
          <div>
            <Chip.Item value="a">A</Chip.Item>
          </div>
        </Chip.Group>
        <Chip.Group name="editable" multiple>
          <Chip.Item value="b">B</Chip.Item>
        </Chip.Group>
      </>,
      { defaultValues: { locked: ["a"], editable: [] } },
    );

    expect(screen.getByRole("checkbox", { name: "A" })).toBeDisabled();
    expect(screen.getByRole("checkbox", { name: "B" })).toBeEnabled();
  });
});
