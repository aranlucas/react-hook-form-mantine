import { type ChangeEvent } from "react";
import { vi } from "vitest";
import { act, renderWithForm, screen, userEvent } from "@test/test-utils";
import { Radio } from "@/Radio/Radio";

describe("Radio", () => {
  it("shows the form value as its checked state, including after reset", () => {
    const { form } = renderWithForm(<Radio name="test" label="Label" />, {
      defaultValues: { test: true },
    });

    const input = screen.getByRole("radio");
    expect(input).toBeChecked();
    act(() => form.reset({ test: false }));
    expect(input).not.toBeChecked();
  });

  it("stores true when clicked and passes the change event to onChange", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn<(event: ChangeEvent<HTMLInputElement>) => void>();

    const { form } = renderWithForm(<Radio name="test" label="Label" onChange={onChange} />, {
      defaultValues: { test: false },
    });

    const input = screen.getByRole("radio");
    await user.click(input);
    expect(form.getValues("test")).toBe(true);
    expect(input).toBeChecked();
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0].target).toBe(input);
  });
});
