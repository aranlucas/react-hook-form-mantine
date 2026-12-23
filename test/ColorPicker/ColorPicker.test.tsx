import { useState } from "react";
import { MantineProvider } from "@mantine/core";
import { useForm } from "react-hook-form";
import { vi } from "vitest";
import { ColorPicker } from "@/index";
import { act, render, screen, userEvent } from "@test/test-utils";

it("skips disabled color controls during submission and restores the reset color", async () => {
  const user = userEvent.setup();
  const save = Promise.withResolvers<void>();
  const onChange = vi.fn();

  function ColorForm() {
    const [saving, setSaving] = useState(false);

    const { control, handleSubmit, reset } = useForm({
      defaultValues: { color: "#ff0000" },
      disabled: saving,
    });

    const submit = handleSubmit(async () => {
      setSaving(true);
      await save.promise;
      setSaving(false);
    });

    return (
      <form
        aria-label="Palette"
        onSubmit={(event) => {
          submit(event).catch(() => {});
        }}
      >
        <button type="submit">Save</button>
        <ColorPicker
          name="color"
          control={control}
          disabled={false}
          hueLabel="Hue"
          saturationLabel="Saturation"
          swatches={["#00ff00"]}
          onChange={onChange}
        />
        <button type="button" onClick={() => reset({ color: "#0000ff" })}>
          Reset
        </button>
      </form>
    );
  }

  render(<ColorForm />, { wrapper: MantineProvider });
  const form = screen.getByRole<HTMLFormElement>("form", { name: "Palette" });

  await user.click(screen.getByRole("button", { name: "Save" }));
  await user.tab();
  await user.keyboard("{ArrowLeft}");
  expect(onChange).not.toHaveBeenCalled();
  expect(screen.getByRole("button", { name: "Reset" })).toHaveFocus();
  await user.keyboard("{Enter}");
  expect(new FormData(form).has("color")).toBe(false);

  await act(() => {
    save.resolve();

    return save.promise;
  });
  expect(new FormData(form).get("color")).toBe("#0000ff");
  await user.click(screen.getByRole("button", { name: "#00ff00" }));
  expect(onChange).toHaveBeenCalledWith("#00ff00");
});
