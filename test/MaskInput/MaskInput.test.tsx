import { screen, renderWithForm, fireEvent } from "@test/test-utils";
import { MaskInput } from "@/MaskInput/MaskInput";

describe("MaskInput", () => {
  it("updates value on user input", () => {
    const { form } = renderWithForm(<MaskInput name="test" label="Phone" mask="***-***-****" />, {
      defaultValues: { test: "" },
    });

    const input = screen.getByRole("textbox", { name: "Phone" });
    fireEvent.change(input, { target: { value: "HelloWorld" } });
    expect(form.getValues("test")).toBe("HelloWorld");
  });
});
