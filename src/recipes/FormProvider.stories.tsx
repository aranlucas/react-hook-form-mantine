import { Button, Group, Stack, Text, Title } from "@mantine/core";
import { FormProvider, useForm } from "react-hook-form";
import { expect } from "storybook/test";
import preview from "../../.storybook/preview";
import { Checkbox } from "../Checkbox/Checkbox";
import { TextInput } from "../TextInput/TextInput";

type Profile = {
  contact: { name: string };
  weeklySummary: boolean;
};

// The wrappers read control from the closest FormProvider. The form type checks nested paths.
function ProfileFields() {
  return (
    <>
      <TextInput<Profile>
        name="contact.name"
        label="Display name"
        rules={{ required: "Enter a display name" }}
      />
      <Checkbox<Profile> name="weeklySummary" label="Send me a weekly summary" />
    </>
  );
}

/** Save updates the defaults in memory. Discard restores the most recently saved values. */
function ProfileEditor() {
  const form = useForm<Profile>({
    defaultValues: { contact: { name: "Ada" }, weeklySummary: false },
  });

  const {
    formState: { isDirty },
    handleSubmit,
    reset,
  } = form;

  return (
    <FormProvider {...form}>
      <form
        noValidate
        onSubmit={(event) => {
          handleSubmit((values) => reset(values))(event).catch(console.error);
        }}
      >
        <Stack p="lg" maw={480}>
          <Title order={1} size="h3">
            Edit profile
          </Title>
          <Text size="sm">
            This example keeps changes in memory. Save a profile, edit it again, then discard the
            edits to return to your saved version.
          </Text>
          <ProfileFields />
          <Group>
            <Button type="submit" disabled={!isDirty}>
              Save changes
            </Button>
            <Button type="button" variant="default" onClick={() => reset()} disabled={!isDirty}>
              Discard edits
            </Button>
          </Group>
          <Text size="sm" role="status">
            {isDirty ? "Unsaved changes" : "No unsaved changes"}
          </Text>
        </Stack>
      </form>
    </FormProvider>
  );
}

const meta = preview.meta({
  title: "Recipes/FormProvider",
  component: ProfileEditor,
  parameters: { form: false },
});

export const EditProfile = meta.story({ name: "Edit profile" });

EditProfile.test(
  "discard restores the last save across nested fields",
  async ({ canvas, userEvent }) => {
    const name = canvas.getByRole("textbox", { name: "Display name" });
    const summary = canvas.getByRole("checkbox", { name: "Send me a weekly summary" });
    const save = canvas.getByRole("button", { name: "Save changes" });

    await userEvent.type(name, " Lovelace");
    await userEvent.click(summary);
    await userEvent.click(save);
    await expect(save).toBeDisabled();

    await userEvent.clear(name);
    await userEvent.click(summary);
    await userEvent.click(canvas.getByRole("button", { name: "Discard edits" }));

    await expect(name).toHaveValue("Ada Lovelace");
    await expect(summary).toBeChecked();
    await expect(canvas.getByRole("status")).toHaveTextContent("No unsaved changes");
  },
);

EditProfile.test(
  "discard clears validation and restores defaults",
  async ({ canvas, userEvent }) => {
    const name = canvas.getByRole("textbox", { name: "Display name" });
    await userEvent.clear(name);
    await userEvent.click(canvas.getByRole("button", { name: "Save changes" }));
    await expect(await canvas.findByText("Enter a display name")).toBeVisible();
    await expect(name).toHaveFocus();

    await userEvent.click(canvas.getByRole("button", { name: "Discard edits" }));
    await expect(name).toHaveValue("Ada");
    await expect(canvas.queryByText("Enter a display name")).not.toBeInTheDocument();
  },
);
