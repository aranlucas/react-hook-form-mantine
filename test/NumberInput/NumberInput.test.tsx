import { screen, renderWithForm, userEvent } from "@test/test-utils";
import { NumberInput } from "@/NumberInput/NumberInput";

describe("NumberInput", () => {
  it("updates value on user input", async () => {
    const user = userEvent.setup();

    const { form } = renderWithForm(<NumberInput name="test" label="Age" />, {
      defaultValues: { test: 0 },
    });

    const input = screen.getByRole("textbox");
    await user.clear(input);
    await user.type(input, "42");
    expect(form.getValues("test")).toBe(42);
  });
});
