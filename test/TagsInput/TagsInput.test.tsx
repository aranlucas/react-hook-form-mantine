import { vi } from "vitest";
import { TagsInput } from "@/index";
import { renderWithForm, screen, userEvent, waitFor } from "@test/test-utils";

const rules = { validate: (tags: string[]) => tags.length > 0 || "Add a tag" };

it("validates the tag that leaving the field adds", async () => {
  const user = userEvent.setup();
  const onBlur = vi.fn();

  const { form } = renderWithForm(
    <TagsInput name="tags" label="Tags" rules={rules} onBlur={onBlur} />,
    { defaultValues: { tags: [] }, mode: "onBlur" },
  );

  await user.click(screen.getByRole("combobox"));
  await user.tab();
  expect(await screen.findByText("Add a tag")).toBeInTheDocument();

  await user.type(screen.getByRole("combobox"), "react");
  await user.tab();
  expect(form.getValues("tags")).toEqual(["react"]);
  await waitFor(() => expect(screen.queryByText("Add a tag")).not.toBeInTheDocument());
  expect(form.getFieldState("tags").isTouched).toBe(true);
  expect(onBlur).toHaveBeenCalledTimes(2);
});
