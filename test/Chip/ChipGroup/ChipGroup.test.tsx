import { type FocusEventHandler } from "react";
import { vi } from "vitest";
import {
  act,
  renderSavingForm,
  screen,
  renderWithForm,
  userEvent,
  waitFor,
} from "@test/test-utils";
import { ChipGroup } from "@/Chip/ChipGroup/ChipGroup";
import { Chip } from "@/Chip/Chip";

describe("ChipGroup", () => {
  it.each([false, true])(
    "validates on item blur and preserves both callbacks (multiple=%s)",
    async (multiple) => {
      const user = userEvent.setup();
      const onGroupBlur = vi.fn<FocusEventHandler<HTMLInputElement>>();
      const onItemBlur = vi.fn<FocusEventHandler<HTMLInputElement>>();

      const { form } = renderWithForm(
        <ChipGroup
          name="test"
          multiple={multiple}
          rules={{ required: "Choose an option" }}
          onBlur={onGroupBlur}
        >
          <div>
            <Chip.Item value="a" onBlur={onItemBlur}>
              A
            </Chip.Item>
          </div>
        </ChipGroup>,
        { defaultValues: { test: multiple ? [] : "" }, mode: "onBlur" },
      );

      const item = screen.getByRole(multiple ? "checkbox" : "radio", { name: "A" });
      await user.tab();
      expect(item).toHaveFocus();
      await user.tab();

      await waitFor(() => {
        expect(form.getFieldState("test").isTouched).toBe(true);
        expect(form.getFieldState("test").error?.message).toBe("Choose an option");
      });
      expect(onGroupBlur).toHaveBeenCalledTimes(1);
      expect(onItemBlur).toHaveBeenCalledTimes(1);
      expect(onGroupBlur.mock.calls[0][0].target).toBe(item);
      expect(onItemBlur.mock.calls[0][0]).toBe(onGroupBlur.mock.calls[0][0]);
    },
  );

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

    renderSavingForm({
      save: save.promise,
      defaultValues: { choice: "a" },
      resetValues: { choice: "b" },
      renderFields: (control) => (
        <ChipGroup control={control} name="choice" disabled={false} onChange={onChange}>
          <Chip.Item value="a" disabled={false}>
            A
          </Chip.Item>
          <Chip.Item value="b">B</Chip.Item>
          <Chip.Item value="c" disabled>
            C
          </Chip.Item>
        </ChipGroup>
      ),
    });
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
