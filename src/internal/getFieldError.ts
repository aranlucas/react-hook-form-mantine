import { type ControllerFieldState } from "react-hook-form";

/**
 * The form's error for a Mantine `error` prop. An error can lack a message, as with
 * `rules={{ required: true }}`; `true` still marks the input invalid without showing text.
 */
export function getFieldError({ error }: ControllerFieldState): string | true | undefined {
  // React Hook Form stores an empty message for a rule without one.
  return error && (error.message === "" ? true : (error.message ?? true));
}
