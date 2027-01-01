import { spawnSync } from "node:child_process";
import { existsSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { pathToFileURL } from "node:url";
import { MantineProvider } from "@mantine/core";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { type FieldValues, useForm } from "react-hook-form";
import { build } from "vite";
import { inject, describe, expect, it } from "vitest";
import type * as PackageEntry from "../../src/index.ts";

// These tests use the tarball that `pnpm pack` produces, not `src/`, so a broken `exports`,
// `files` or build output fails here before a release publishes it.
const consumerDir = inject("consumerDir");

const consumerSource = `import { useForm } from "react-hook-form";
import {
  bindFields, DatePickerInput, MonthPicker, TextInput, useFieldController, YearPickerInput,
} from "react-hook-form-mantine";

type Schedule = { day: string | null; months: string[]; years: [string | null, string | null] };

export function Pickers() {
  const { control } = useForm<Schedule>();
  return (
    <>
      <DatePickerInput control={control} name="day" onChange={(day) => day?.trim()} />
      <MonthPicker<Schedule> name="months" type="multiple" onChange={(months) => months.map((m) => m.trim())} />
      <YearPickerInput<Schedule> name="years" type="range" onChange={([start, end]) => start ?? end} />
      {/* @ts-expect-error A range has exactly two endpoints. */}
      <DatePickerInput name="years" type="range" onChange={(range) => range[2]} />
    </>
  );
}

export function Example() {
  const { control } = useForm<{ name: string }>({ defaultValues: { name: "Ada" } });
  return <TextInput control={control} name="name" label="Name" disabled exact={false} />;
}

export function Custom() {
  const { control } = useForm<{ name: string }>();
  const { field } = useFieldController({ control, name: "name" });
  return <input {...field} />;
}

export function WrongName() {
  const { control } = useForm<{ name: string }>();
  // @ts-expect-error "missing" is not a field of the form values.
  return <TextInput control={control} name="missing" />;
}

export function useBoundFields() {
  const { control } = useForm<{ address: { city: string } }>();
  return bindFields(control, { TextInput });
}

export function Bound() {
  const Field = useBoundFields();
  return <Field.TextInput name="address.city" label="City" />;
}

export function WrongBoundName() {
  const Field = useBoundFields();
  // @ts-expect-error "address.town" is not a field of the form values.
  return <Field.TextInput name="address.town" />;
}
`;

// Loads the package entry at run time. The bare specifier resolves through the package's `exports`,
// as Node does for a consumer.
async function loadPackage() {
  const entry = import.meta.resolve(
    "react-hook-form-mantine",
    pathToFileURL(join(consumerDir, "index.js")).href,
  );

  const loaded: unknown = await import(/* @vite-ignore */ entry);

  // SAFETY: the built entry exports what src/index.ts exports. The tests that use it fail if it does not.
  return loaded as typeof PackageEntry;
}

// Bundles an app that imports from the installed package. Dependencies stay imports, so the output
// shows which of them the app would ship.
async function bundle(name: string, source: string) {
  const entry = join(consumerDir, `${name}.js`);
  writeFileSync(entry, source);

  const result = await build({
    root: consumerDir,
    configFile: false,
    logLevel: "silent",
    build: {
      write: false,
      minify: false,
      lib: { entry, formats: ["es"] },
      rolldownOptions: { external: /^(?!react-hook-form-mantine)[\w@]/ },
    },
  });

  const [output] = [result].flat();

  if (!output || !("output" in output)) {
    throw new Error("Vite returned no bundle.");
  }

  const [chunk] = output.output;

  return {
    imports: chunk.imports,
    modules: chunk.moduleIds.map((id) => basename(id, ".js")).filter((id) => id !== name),
  };
}

describe("packed react-hook-form-mantine", () => {
  it("ships only the built files", () => {
    const packageDir = join(consumerDir, "node_modules", "react-hook-form-mantine");
    expect(existsSync(join(packageDir, "dist", "index.js"))).toBe(true);
    expect(existsSync(join(packageDir, "dist", "index.d.ts"))).toBe(true);
    expect(existsSync(join(packageDir, "src"))).toBe(false);
  });

  it("type-checks for a consumer using module nodenext", () => {
    writeFileSync(join(consumerDir, "example.tsx"), consumerSource);
    // Mantine's own typings import CSS files; a bundler normally supplies this declaration.
    writeFileSync(join(consumerDir, "css.d.ts"), 'declare module "*.css";\n');
    writeFileSync(
      join(consumerDir, "tsconfig.json"),
      JSON.stringify({
        compilerOptions: {
          module: "nodenext",
          moduleResolution: "nodenext",
          target: "es2022",
          lib: ["esnext", "dom"],
          jsx: "react-jsx",
          strict: true,
          noEmit: true,
          types: ["react"],
        },
        files: ["example.tsx", "css.d.ts"],
      }),
    );
    const tsc = join(consumerDir, "node_modules", "typescript", "bin", "tsc");
    const result = spawnSync(process.execPath, [tsc, "-p", consumerDir], { encoding: "utf8" });

    // tsc prints its diagnostics to stdout; an empty string and status 0 mean none were found.
    expect(result.stdout).toBe("");
    expect(result.status).toBe(0);
  });

  it("server-renders a wrapped input through the package entry point", async () => {
    const { TextInput, useFieldController } = await loadPackage();
    expect(TextInput).toBeTypeOf("function");
    expect(useFieldController).toBeTypeOf("function");

    const values: FieldValues = { name: "Ada" };

    function Form() {
      const { control } = useForm({ defaultValues: values });

      return createElement(TextInput, { control, name: "name", label: "Name" });
    }

    const html = renderToString(
      createElement(MantineProvider, { env: "test" }, createElement(Form)),
    );

    expect(html).toContain('value="Ada"');
    expect(html).toContain("Name");
  });

  it("server-renders bound inputs through the package entry point", async () => {
    const { bindFields, TextInput } = await loadPackage();

    function Form() {
      const { control } = useForm({ defaultValues: { address: { city: "Lima" } } });
      const Field = bindFields(control, { TextInput });

      return createElement(Field.TextInput, { name: "address.city", label: "City" });
    }

    const html = renderToString(
      createElement(MantineProvider, { env: "test" }, createElement(Form)),
    );

    expect(html).toContain('value="Lima"');
    expect(html).toContain('name="address.city"');
  });

  it("bundles only the inputs an app imports", async () => {
    const plain = await bundle("plain", 'export { TextInput } from "react-hook-form-mantine";');

    const bound = await bundle(
      "bound",
      `import { bindFields, TextInput } from "react-hook-form-mantine";
export const bind = (control) => bindFields(control, { TextInput });`,
    );

    expect(plain.modules.toSorted()).toEqual(["TextInput", "getFieldError", "useFieldController"]);
    expect(bound.modules.toSorted()).toEqual([
      "TextInput",
      "bindFields",
      "getFieldError",
      "useFieldController",
    ]);
    expect(plain.imports).not.toContain("@mantine/dates");
    expect(bound.imports).not.toContain("@mantine/dates");
  });
});
