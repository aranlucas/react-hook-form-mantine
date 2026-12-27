import { vi } from "vitest";
import { Rating } from "@/index";
import { act, renderSavingForm, screen, userEvent } from "@test/test-utils";

it("locks the rating during submission and restores the reset value when enabled", async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  const save = Promise.withResolvers<void>();

  renderSavingForm({
    save: save.promise,
    defaultValues: { score: 2 },
    resetValues: { score: 4 },
    saveFirst: true,
    renderFields: (control) => (
      <Rating
        control={control}
        name="score"
        disabled={false}
        readOnly={false}
        getSymbolLabel={String}
        onChange={onChange}
      />
    ),
  });
  expect(screen.getByRole("radio", { name: "2" })).toBeChecked();
  await user.click(screen.getByRole("button", { name: "Save" }));
  // Tab should skip the locked rating so Space activates Reset while the save is pending.
  await user.tab();
  await user.keyboard("{ArrowRight}[Space]");
  expect(onChange).not.toHaveBeenCalled();
  expect(screen.getByRole("button", { name: "Reset" })).toHaveFocus();
  expect(screen.queryByRole("radio")).not.toBeInTheDocument();

  await act(() => {
    save.resolve();

    return save.promise;
  });
  expect(screen.getByRole("radio", { name: "4" })).toBeChecked();
  await user.tab({ shift: true });
  await user.keyboard("{ArrowRight}[Space]");
  expect(onChange).toHaveBeenCalledWith(5);
});
