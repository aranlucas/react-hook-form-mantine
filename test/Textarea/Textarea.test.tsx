import { screen, renderWithForm, userEvent } from "@test/test-utils";
import { Textarea } from "@/Textarea/Textarea";

describe("Textarea", () => {
  it("updates value on user input", async () => {
    const user = userEvent.setup();

    const { form } = renderWithForm(<Textarea name="test" label="Label" />, {
      defaultValues: { test: "" },
    });

    const input = screen.getByRole("textbox");
    await user.type(input, "Hello");
    expect(form.getValues("test")).toBe("Hello");
  });
});
