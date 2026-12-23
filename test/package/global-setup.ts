import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import type { TestProject } from "vitest/node";

declare module "vitest" {
  export interface ProvidedContext {
    consumerDir: string;
  }
}

// Peer dependencies and the package's own dependency, linked from this repo's install so the
// consumer needs no network and shares one React with the test runner.
const linkedPackages = [
  "react",
  "react-dom",
  "react-hook-form",
  "merge-refs",
  "@mantine/core",
  "@mantine/dates",
  "@mantine/hooks",
  "@types/react",
  "typescript",
];

// Builds the package, packs it exactly as `npm publish` would, and unpacks the tarball into a
// throwaway consumer project under the OS temp directory.
export default function setup(project: TestProject) {
  const root = resolve(import.meta.dirname, "..", "..");
  const workDir = mkdtempSync(join(tmpdir(), "rhf-mantine-pack-"));
  const consumerDir = join(workDir, "consumer");
  const nodeModules = join(consumerDir, "node_modules");

  // The peer-floor job builds before swapping React Hook Form for the consumer's version.
  if (process.env.TEST_PREBUILT_DIST !== "1") {
    // Vitest sets NODE_ENV=test, which would switch the build to the development JSX runtime.
    execFileSync("pnpm", ["build"], {
      cwd: root,
      stdio: "inherit",
      env: { ...process.env, NODE_ENV: "production" },
    });
  }

  execFileSync("pnpm", ["pack", "--pack-destination", workDir], { cwd: root, stdio: "inherit" });
  const tarball = readdirSync(workDir).find((name) => name.endsWith(".tgz"));

  if (!tarball) {
    throw new Error("pnpm pack produced no tarball.");
  }

  const packageDir = join(nodeModules, "react-hook-form-mantine");
  mkdirSync(packageDir, { recursive: true });
  execFileSync("tar", ["-xzf", join(workDir, tarball), "-C", packageDir, "--strip-components=1"]);

  for (const name of linkedPackages) {
    const target = join(nodeModules, name);
    mkdirSync(join(target, ".."), { recursive: true });
    symlinkSync(join(root, "node_modules", name), target, "dir");
  }

  writeFileSync(
    join(consumerDir, "package.json"),
    JSON.stringify({ name: "consumer", private: true, type: "module" }),
  );

  project.provide("consumerDir", consumerDir);

  return () => {
    rmSync(workDir, { recursive: true, force: true });
  };
}
