import type { DatePickerType } from "@mantine/dates";
import type { Control } from "react-hook-form";
import { expectTypeOf } from "vitest";
import {
  bindFields,
  DatePicker,
  DatePickerInput,
  type DatePickerInputProps,
  MonthPicker,
  MonthPickerInput,
  YearPicker,
  YearPickerInput,
} from "@/index";

type Day = string | null;

type Range = [Day, Day];

type Form = { day: Day; days: string[]; range: Range };

type ControlledProps = { control: Control<Form> };

type DynamicProps = { type: DatePickerType };

export function PickerModes({ control }: ControlledProps) {
  const Field = bindFields(control, { MonthPicker });

  return (
    <>
      <DatePickerInput
        control={control}
        name="day"
        onChange={(day) => expectTypeOf(day).toEqualTypeOf<Day>()}
      />
      <DatePicker
        name="range"
        type="range"
        onChange={(range) => expectTypeOf(range).toEqualTypeOf<Range>()}
      />
      <MonthPickerInput<Form>
        name="days"
        type="multiple"
        allowDeselect={false}
        onChange={(days) => expectTypeOf(days).toEqualTypeOf<string[]>()}
      />
      <MonthPicker<Form>
        name="day"
        type="default"
        onChange={(day) => expectTypeOf(day).toEqualTypeOf<Day>()}
      />
      <YearPickerInput<Form>
        name="range"
        type="range"
        onChange={(range) => expectTypeOf(range).toEqualTypeOf<Range>()}
      />
      <YearPicker
        control={control}
        name="days"
        type="multiple"
        onChange={(days) => expectTypeOf(days).toEqualTypeOf<string[]>()}
      />
      <Field.MonthPicker name="range" type="range" defaultValue={[null, null]} />
      {/* @ts-expect-error Bound pickers still check the named field's default value. */}
      <Field.MonthPicker name="range" type="range" defaultValue="2026-01-01" />
      {/* @ts-expect-error A range can contain null endpoints. */}
      <DatePickerInput name="range" type="range" onChange={(days: string[]) => days.join()} />
      {/* @ts-expect-error The default mode returns a single date. */}
      <MonthPicker name="day" onChange={(range: Range) => range.join()} />
      {/* @ts-expect-error Field names still come from the control. */}
      <YearPicker control={control} name="missing" type="multiple" />
      {/* @ts-expect-error React Hook Form owns the value. */}
      <YearPickerInput<Form> name="day" value="2026-01-01" />
    </>
  );
}

export function PickerProps({ type }: DynamicProps) {
  const props: DatePickerInputProps<Form> = {
    name: "day",
    type,
    onChange: (value) => expectTypeOf(value).toEqualTypeOf<Day | Range | string[]>(),
  };

  const range: DatePickerInputProps<Form, "range"> = {
    name: "range",
    type: "range",
    onChange: (value) => expectTypeOf(value).toEqualTypeOf<Range>(),
  };

  return (
    <>
      <DatePickerInput {...props} />
      <DatePickerInput
        {...props}
        onChange={(value) => expectTypeOf(value).toEqualTypeOf<Day | Range | string[]>()}
      />
      <DatePickerInput {...range} />
      <DatePickerInput<Form>
        name="day"
        type={type}
        onChange={(value) => expectTypeOf(value).toEqualTypeOf<Day | Range | string[]>()}
      />
      {/* @ts-expect-error Without type="range" the picker would emit a single date. */}
      <DatePickerInput<Form, "range"> name="range" />
      {/* @ts-expect-error A dynamic mode can emit more than a single date. */}
      <DatePickerInput<Form> name="day" type={type} onChange={(day: Day) => day?.trim()} />
    </>
  );
}
