import { type ComponentType, memo, type ReactNode } from "react";
import {
  type Control,
  type FieldPath,
  type FieldValues,
  type UseControllerProps,
} from "react-hook-form";
import type { FileInput, FileInputProps } from "../FileInput/FileInput.js";

// `never` accepts any props without `any`; the precise props come back through `infer`.
type FieldComponent = (props: never) => ReactNode;

type GroupedField = FieldComponent & { Group: FieldComponent; Item: unknown };

type FieldComponents = Record<string, FieldComponent>;

// Distributes, so a component whose props are a union keeps that union.
type InputProps<P> = P extends unknown ? Omit<P, keyof UseControllerProps> : never;

type BoundProps<P, T extends FieldValues, TName extends FieldPath<T>> = InputProps<P> &
  Omit<UseControllerProps<T, TName>, "control">;

type IsSame<A, B> =
  (<X>() => X extends A ? 1 : 2) extends <X>() => X extends B ? 1 : 2 ? true : false;

type BoundInput<C extends FieldComponent, T extends FieldValues> =
  // Inferring props erases a component's own type parameters. FileInput is the only wrapper with one.
  IsSame<C, typeof FileInput> extends true
    ? <TName extends FieldPath<T>, Multiple extends boolean = false>(
        props: BoundProps<FileInputProps<FieldValues, Multiple>, T, TName>,
      ) => ReactNode
    : C extends (props: infer P) => ReactNode
      ? <TName extends FieldPath<T>>(props: BoundProps<P, T, TName>) => ReactNode
      : never;

/** Inputs and their groups get a checked name and a bound control. Items stay unbound. */
export type BoundField<C extends FieldComponent, T extends FieldValues> = C extends GroupedField
  ? BoundInput<C, T> & { Group: BoundInput<C["Group"], T>; Item: C["Item"] }
  : BoundInput<C, T>;

/** What `bindFields` returns for the components `C` and the form values `T`. */
export type BoundFields<C extends FieldComponents, T extends FieldValues> = {
  [K in keyof C]: BoundField<C[K], T>;
};

// An input that ignores `control` (Mantine's own TextInput, say) would render but never reach the
// form, so it is rejected here. The string is the message TypeScript prints.
type Bindable<C extends FieldComponent, T extends FieldValues> = C extends (
  props: infer P extends { control?: unknown; name: unknown },
) => ReactNode
  ? "control" extends keyof P
    ? string extends P["name"]
      ? C
      : FieldPath<T> extends P["name"]
        ? C
        : "This input is typed for a different form"
    : "This input does not take `control`; import it from react-hook-form-mantine"
  : "This input does not take `control`; import it from react-hook-form-mantine";

type BoundComponent = ComponentType<Omit<UseControllerProps, "control">>;

// A new component type makes React remount the input and drop focus, so each (control, component)
// pair gets one bound component for as long as the form lives.
const boundByControl = new WeakMap<Control, WeakMap<FieldComponent, BoundComponent>>();

function hasGroup(component: FieldComponent): component is GroupedField {
  // oxlint-disable-next-line anti-slop/no-runtime-typeof -- Custom inputs can have unrelated statics. Only bind a callable group.
  return "Group" in component && "Item" in component && typeof component.Group === "function";
}

function bindField(control: Control, component: FieldComponent): BoundComponent {
  const bound = boundByControl.get(control) ?? new WeakMap<FieldComponent, BoundComponent>();
  const existing = bound.get(component);

  if (existing) {
    return existing;
  }

  // SAFETY: Bindable only lets components through that take `name` and `control`.
  const Component = component as ComponentType<UseControllerProps>;

  // Each input subscribes to its own form state, so a parent render with the same props can skip it.
  const Bound: BoundComponent = memo((props) => <Component {...props} control={control} />);

  Bound.displayName = `Bound(${Component.displayName ?? Component.name})`;
  boundByControl.set(control, bound.set(component, Bound));

  // Only the group registers with the form. Its items read the selection from Mantine context.
  if (hasGroup(component)) {
    Object.assign(Bound, { Group: bindField(control, component.Group), Item: component.Item });
  }

  return Bound;
}

/**
 * Binds inputs to one form, so fields need only a `name`, checked against the form's values.
 *
 * Call it while rendering: the same `control` and component always give back the same bound
 * component, so inputs keep focus. Only the inputs you pass are bundled.
 *
 * @example
 * const { control } = useForm<Profile>();
 * const Field = bindFields(control, { TextInput, Select });
 *
 * <Field.TextInput name="address.city" label="City" />;
 */
export function bindFields<
  T extends FieldValues,
  TContext,
  TTransformedValues,
  C extends FieldComponents,
>(
  control: Control<T, TContext, TTransformedValues>,
  components: C & { [K in keyof C]: Bindable<C[K], T> },
): BoundFields<C, T> {
  // SAFETY: the control is only handed back to an input; its value types were checked above.
  const anyControl = control as Control;
  const fields: Record<string, BoundComponent> = {};

  for (const [name, component] of Object.entries<FieldComponent>(components)) {
    fields[name] = bindField(anyControl, component);
  }

  // SAFETY: every key of `components` now holds that component with `control` filled in.
  return fields as BoundFields<C, T>;
}
