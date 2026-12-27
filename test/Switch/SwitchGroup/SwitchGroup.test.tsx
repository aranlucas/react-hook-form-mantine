import { screen, renderWithForm, userEvent } from "@test/test-utils";
import { SwitchGroup } from "@/Switch/SwitchGroup/SwitchGroup";
import { Switch } from "@/Switch/Switch";

describe("SwitchGroup", () => {
  it("toggles value on click", async () => {
    const user = userEvent.setup();

    const { form } = renderWithForm(
      <SwitchGroup name="test" label="Options">
        <Switch.Item value="a" label="A" />
        <Switch.Item value="b" label="B" />
      </SwitchGroup>,
      { defaultValues: { test: [] } },
    );

    await user.click(screen.getByText("A"));
    expect(form.getValues("test")).toEqual(["a"]);
  });
});
