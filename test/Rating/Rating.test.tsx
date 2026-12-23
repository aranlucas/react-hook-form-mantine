import { useState } from "react";
import { MantineProvider } from "@mantine/core";
import { useForm } from "react-hook-form";
import { vi } from "vitest";
import { Rating } from "@/index";
import { act, render, screen, userEvent } from "@test/test-utils";

it("locks the rating during submission and restores the reset value when enabled", async () => {
  const user = userEvent.setup();
  const onChange = vi.fn();
  const save = Promise.withResolvers<void>();

  function RatingForm() {
    const [saving, setSaving] = useState(false);

    const { control, handleSubmit, reset } = useForm({
      defaultValues: { score: 2 },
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
        <button type="submit">Save</button>
        <Rating
          control={control}
          name="score"
          disabled={false}
          readOnly={false}
          getSymbolLabel={String}
          onChange={onChange}
        />
        <button type="button" onClick={() => reset({ score: 4 })}>
          Reset
        </button>
      </form>
    );
  }

  render(<RatingForm />, { wrapper: MantineProvider });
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
