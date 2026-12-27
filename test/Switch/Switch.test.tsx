import { screen, renderWithForm, userEvent } from "@test/test-utils";
import { Switch } from "@/Switch/Switch";

describe("Switch", () => {
  it("toggles value on click", async () => {
    const user = userEvent.setup();

    const { form } = renderWithForm(<Switch name="test" label="Label" />, {
      defaultValues: { test: false },
    });

    await user.click(screen.getByRole("switch"));
    expect(form.getValues("test")).toBe(true);
  });
});
