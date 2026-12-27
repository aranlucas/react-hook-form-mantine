import { vi } from "vitest";
import { ColorPicker } from "@/index";
import { act, renderSavingForm, screen, userEvent } from "@test/test-utils";

it("skips disabled color controls during submission and restores the reset color", async () => {
  const user = userEvent.setup();
  const save = Promise.withResolvers<void>();
  const onChange = vi.fn();

  renderSavingForm({
    save: save.promise,
    defaultValues: { color: "#ff0000" },
    resetValues: { color: "#0000ff" },
    saveFirst: true,
    renderFields: (control) => (
      <ColorPicker
        name="color"
        control={control}
        disabled={false}
        hueLabel="Hue"
        saturationLabel="Saturation"
        swatches={["#00ff00"]}
        onChange={onChange}
      />
    ),
  });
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
