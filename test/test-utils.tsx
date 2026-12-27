import { type ReactNode, useEffect, useState } from "react";
import { render as rtlRender } from "@testing-library/react";
import {
  type Control,
  FormProvider,
  useForm,
  type FieldValues,
  type UseFormProps,
  type UseFormReturn,
} from "react-hook-form";
import { MantineProvider } from "@mantine/core";
import { type RenderResult } from "@testing-library/react";

type ProviderProps = { children: React.ReactNode };

type FormRenderResult<T extends FieldValues> = RenderResult & { form: UseFormReturn<T> };

type FormCapture<T extends FieldValues> = { form?: UseFormReturn<T> };

export function renderWithForm<T extends FieldValues = FieldValues>(
  ui: React.ReactElement,
  formOptions?: UseFormProps<T>,
): FormRenderResult<T> {
  const captured: FormCapture<T> = {};

  function Wrapper({ children }: ProviderProps) {
    const methods = useForm<T>(formOptions);

    useEffect(() => {
      captured.form = methods;
    }, [methods]);

    return (
      <MantineProvider env="test">
        <FormProvider {...methods}>{children}</FormProvider>
      </MantineProvider>
    );
  }

  const result = rtlRender(ui, { wrapper: Wrapper });

  if (!captured.form) {
    throw new Error("The form provider did not mount during render.");
  }

  return { ...result, form: captured.form };
}

type SavingFormOptions = {
  /** Settles when the pending submission finishes. */
  save: Promise<void>;
  defaultValues: FieldValues;
  /** Values the Reset button passes to `reset`. */
  resetValues: FieldValues;
  /** Put the Save button before the fields instead of after them. */
  saveFirst?: boolean;
  renderFields: (control: Control) => ReactNode;
};

/**
 * Renders a "Palette" form whose submit handler disables the whole form until `save` settles,
 * with Save and Reset buttons around the fields.
 */
export function renderSavingForm({
  save,
  defaultValues,
  resetValues,
  saveFirst = false,
  renderFields,
}: SavingFormOptions) {
  function SavingForm() {
    const [saving, setSaving] = useState(false);
    const { control, handleSubmit, reset } = useForm({ defaultValues, disabled: saving });

    const submit = handleSubmit(async () => {
      setSaving(true);
      await save;
      setSaving(false);
    });

    const saveButton = <button type="submit">Save</button>;

    return (
      <form
        aria-label="Palette"
        onSubmit={(event) => {
          submit(event).catch(() => {});
        }}
      >
        {saveFirst ? saveButton : null}
        {renderFields(control)}
        {saveFirst ? null : saveButton}
        <button type="button" onClick={() => reset(resetValues)}>
          Reset
        </button>
      </form>
    );
  }

  return rtlRender(<SavingForm />, { wrapper: MantineProvider });
}

export * from "@testing-library/react";

export { default as userEvent } from "@testing-library/user-event";
