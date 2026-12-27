import { screen, renderWithForm, fireEvent } from "@test/test-utils";
import { TimeInput } from "@/TimeInput/TimeInput";

describe("TimeInput", () => {
  it("updates value on user input", () => {
    const { form } = renderWithForm(<TimeInput name="test" label="Label" />, {
      defaultValues: { test: "" },
    });

    const input = screen.getByLabelText("Label");
    fireEvent.change(input, { target: { value: "12:34" } });
    expect(form.getValues("test")).toBe("12:34");
  });
});
