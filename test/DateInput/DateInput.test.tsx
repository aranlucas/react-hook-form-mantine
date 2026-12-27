import { screen, renderWithForm, userEvent } from "@test/test-utils";
import { DateInput } from "@/DateInput/DateInput";

describe("DateInput", () => {
  it("updates value on user input", async () => {
    const user = userEvent.setup();

    const { form } = renderWithForm(
      <DateInput name="test" label="Label" valueFormat="YYYY-MM-DD" />,
      {
        defaultValues: { test: null },
      },
    );

    const input = screen.getByRole("textbox");
    await user.type(input, "2024-01-15");
    expect(form.getValues("test")).toBe("2024-01-15");
  });
});
