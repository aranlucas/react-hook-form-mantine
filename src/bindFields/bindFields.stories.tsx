import { Button, Code, Group, Stack } from "@mantine/core";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { expect } from "storybook/test";
import preview from "../../.storybook/preview";
import { Checkbox } from "../Checkbox/Checkbox";
import { NumberInput } from "../NumberInput/NumberInput";
import { TextInput } from "../TextInput/TextInput";
import { bindFields } from "./bindFields";

type Order = {
  customer: { name: string };
  extras: string[];
  items: { product: string; quantity: number }[];
};

/** Bind the inputs once, then give each field only a `name`. Wrong names are type errors. */
function OrderForm() {
  const { control, handleSubmit } = useForm<Order>({
    defaultValues: {
      customer: { name: "" },
      extras: [],
      items: [{ product: "Coffee", quantity: 1 }],
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: "items" });
  const values = useWatch({ control });
  const Field = bindFields(control, { Checkbox, NumberInput, TextInput });

  return (
    <form
      noValidate
      onSubmit={(event) => {
        handleSubmit(() => {})(event).catch(console.error);
      }}
    >
      <Stack p="lg" maw={560}>
        <Field.TextInput
          name="customer.name"
          label="Customer"
          rules={{ required: "Enter the customer's name" }}
        />
        {fields.map((item, index) => (
          <Group key={item.id} align="end">
            <Field.TextInput name={`items.${index}.product`} label={`Product ${index + 1}`} />
            <Field.NumberInput name={`items.${index}.quantity`} label={`Quantity ${index + 1}`} />
            <Button variant="default" onClick={() => remove(index)}>
              Remove product {index + 1}
            </Button>
          </Group>
        ))}
        <Button variant="default" onClick={() => append({ product: "", quantity: 1 })}>
          Add product
        </Button>
        <Field.Checkbox.Group name="extras" label="Extras">
          <Group mt="xs">
            <Field.Checkbox.Item value="gift" label="Gift wrap" />
            <Field.Checkbox.Item value="express" label="Express delivery" />
          </Group>
        </Field.Checkbox.Group>
        <Button type="submit">Place order</Button>
        <Code block data-testid="values">
          {JSON.stringify(values, null, 2)}
        </Code>
      </Stack>
    </form>
  );
}

const meta = preview.meta({
  title: "Recipes/bindFields",
  component: OrderForm,
  parameters: { form: false },
});

export const OrderFormStory = meta.story({ name: "Order form" });

// `useWatch` re-renders the form, and so calls `bindFields` again, on every keystroke.
OrderFormStory.test("keeps focus and the caret while typing", async ({ canvas, userEvent }) => {
  const customer = canvas.getByRole<HTMLInputElement>("textbox", { name: "Customer" });

  await userEvent.type(customer, "Ada Byron");
  customer.setSelectionRange(4, 4);
  await userEvent.keyboard("King ");

  await expect(canvas.getByTestId("values")).toHaveTextContent('"name": "Ada King Byron"');
  await expect(canvas.getByRole("textbox", { name: "Customer" })).toBe(customer);
  await expect(customer).toHaveFocus();
  await expect(customer.selectionStart).toBe(9);
});

OrderFormStory.test("follows field array rows", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Add product" }));
  await userEvent.type(canvas.getByRole("textbox", { name: "Product 2" }), "Tea");
  await userEvent.click(canvas.getByRole("button", { name: "Remove product 1" }));

  await expect(canvas.getByRole("textbox", { name: "Product 1" })).toHaveValue("Tea");
  await expect(canvas.getByTestId("values")).toHaveTextContent('"product": "Tea"');
});

OrderFormStory.test("keeps focus when a group selection changes", async ({ canvas, userEvent }) => {
  const gift = canvas.getByRole("checkbox", { name: "Gift wrap" });

  await userEvent.click(gift);
  await expect(canvas.getByTestId("values")).toHaveTextContent('"gift"');
  await expect(gift).toHaveFocus();
  await userEvent.keyboard(" ");
  await expect(canvas.getByTestId("values")).not.toHaveTextContent('"gift"');
});

OrderFormStory.test("focuses the invalid field on submit", async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole("button", { name: "Place order" }));

  await expect(await canvas.findByText("Enter the customer's name")).toBeVisible();
  await expect(canvas.getByRole("textbox", { name: "Customer" })).toHaveFocus();
});
