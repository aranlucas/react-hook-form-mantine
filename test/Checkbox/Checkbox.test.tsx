import { screen, renderWithForm } from "@test/test-utils";
import { Checkbox } from "@/Checkbox/Checkbox";

describe("Checkbox", () => {
  it("binds the form value to checked, not the value attribute", () => {
    renderWithForm(<Checkbox name="test" label="Label" />, { defaultValues: { test: true } });

    const input = screen.getByRole("checkbox");
    expect(input).toBeChecked();
    expect(input).not.toHaveAttribute("value", "true");
  });
});
