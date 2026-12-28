import { useForm } from "react-hook-form";
import { bindFields, Checkbox, Chip, Radio, Switch, TextInput } from "@/index";

type Order = { gift: boolean; options: { extras: string[]; size: string } };

export function BoundGroupContract() {
  const { control } = useForm<Order>();
  const Field = bindFields(control, { Checkbox, Chip, Radio, Switch, TextInput });

  return (
    <>
      <Field.Checkbox name="gift" />
      <Field.Checkbox.Group
        name="options.extras"
        rules={{ validate: (extras) => extras.includes("wrap") }}
      >
        <Field.Checkbox.Item value="wrap" label="Gift wrap" />
      </Field.Checkbox.Group>
      <Field.Chip.Group multiple name="options.extras" defaultValue={[]}>
        <Field.Chip.Item value="card">Card</Field.Chip.Item>
      </Field.Chip.Group>

      {/* @ts-expect-error The nested field must exist. */}
      <Field.Radio.Group name="options.missing">{null}</Field.Radio.Group>
      {/* @ts-expect-error The group already has its control. */}
      <Field.Switch.Group name="options.extras" control={control}>
        {null}
      </Field.Switch.Group>
      {/* @ts-expect-error The default value must match the named field. */}
      <Field.Radio.Group name="options.size" defaultValue={[]}>
        {null}
      </Field.Radio.Group>
      {/* @ts-expect-error Items do not register their own controllers. */}
      <Field.Checkbox.Item value="wrap" control={control} />
      {/* @ts-expect-error Only inputs with groups expose Group. */}
      <Field.TextInput.Group name="options.size" />
    </>
  );
}
