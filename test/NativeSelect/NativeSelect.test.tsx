import { screen, renderWithForm, userEvent } from "@test/test-utils";
import { NativeSelect } from "@/NativeSelect/NativeSelect";

describe("NativeSelect", () => {
  it("selects value on change", async () => {
    const user = userEvent.setup();

    const { form } = renderWithForm(<NativeSelect name="test" label="Option" data={["A", "B"]} />, {
      defaultValues: { test: "" },
    });

    await user.selectOptions(screen.getByRole("combobox"), "A");
    expect(form.getValues("test")).toBe("A");
  });
});
