# Feature map

| File | What it covers |
| --- | --- |
| [form.md](form.md) | The example form: errors, values of every input, reset |
| [binding.md](binding.md) | `bindFields` and `useFieldController`, run and type-checked from the README |

## Baseline

The shell from [SKILL.md](../SKILL.md) is open, the browser shows the example, and Doctor printed six `ok` lines.

## Proof rules

- The proof is the submitted JSON and, for switches, chips and choices, the `shown` list: a field can save a value and still look unchanged. A value must have the right type too: `18`, not `"18"`.
- Use roles and labels to find inputs. Mantine's class names change between versions.
- The date, slider and color inputs come from the example's current Mantine version. The lowest supported versions are tested only in CI.
