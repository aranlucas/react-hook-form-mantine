// Runs the verify guide's Clean up section in a fresh shell where SITE, APP,
// VITE and STUB hold the PID of an unrelated process. Cleanup must not signal
// it, must not stop a proxy it cannot prove is its own, and must keep the run.
import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import {
  chmodSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, test } from "vitest";

const guide = readFileSync(join(import.meta.dirname, "../.agents/skills/verify/SKILL.md"), "utf8");

const section = guide.slice(guide.indexOf("## Clean up"));

const end = section.indexOf("\n## ", 5);

const cleanup =
  /```(?:sh|bash|zsh)\n([\s\S]*?)```/u.exec(end === -1 ? section : section.slice(0, end))?.[1] ??
  "";

const shells = ["/bin/bash", "/bin/zsh"].filter((shell) => existsSync(shell));

const success = /server stopped|proxy stopped|evidence kept|all processes stopped/u;

let roots: string[] = [];

let decoys: ChildProcess[] = [];

// A zombie has exited even though its PID still answers, so read its state.
function isAlive(pid: number) {
  const state = spawnSync("ps", ["-o", "stat=", "-p", String(pid)], { encoding: "utf8" });

  return state.status === 0 && state.stdout.trim() !== "" && !state.stdout.trim().startsWith("Z");
}

afterEach(() => {
  for (const decoy of decoys) {
    decoy.kill("SIGKILL");
  }

  for (const root of roots) {
    const record = join(root, "decoy.pid");
    const pid = existsSync(record) ? Number(readFileSync(record, "utf8")) : 0;

    if (pid > 1 && isAlive(pid)) {
      process.kill(pid, "SIGKILL");
    }

    rmSync(root, { recursive: true, force: true });
  }

  decoys = [];
  roots = [];
});

function stage() {
  const root = realpathSync(mkdtempSync(join(tmpdir(), "verify-cleanup-")));

  roots.push(root);

  const [repo, run, work, evidence, bin] = ["repo", "run", "work", "evidence", "bin"].map((name) =>
    join(root, name),
  );

  for (const dir of [repo, join(run, "portless"), work, evidence, bin]) {
    mkdirSync(dir, { recursive: true });
  }

  // Hooks export GIT_DIR, so initialize the stand-in checkout without inheriting it.
  spawnSync("git", ["init", "-q", repo], { env: { PATH: process.env.PATH } });
  writeFileSync(join(run, ".verify-run"), `${run}\n`);

  // A waiting sh parent reaps the decoy, so a signal shows up as a real exit.
  const holder = spawn("sh", ["-c", 'sleep 60 & echo $! > "$OUT"; wait'], {
    cwd: root,
    stdio: "ignore",
    env: { PATH: process.env.PATH, OUT: join(root, "decoy.pid") },
  });

  decoys.push(holder);
  spawnSync("sh", [
    "-c",
    'for i in $(seq 100); do [ -s "$1" ] && exit 0; sleep 0.02; done; exit 1',
    "sh",
    join(root, "decoy.pid"),
  ]);

  const decoy = Number(readFileSync(join(root, "decoy.pid"), "utf8"));

  writeFileSync(join(run, "portless", "proxy.pid"), `${decoy}\n`);

  // Stand-ins for the proxy and browser CLIs: they only log that they were called.
  for (const name of ["portless", "playwright-cli"]) {
    writeFileSync(join(bin, name), `#!/bin/sh\necho "${name} $*" >> "${join(root, "calls")}"\n`);
    chmodSync(join(bin, name), 0o755);
  }

  return { root, repo, run, work, evidence, bin, decoy, calls: join(root, "calls") };
}

describe.each(shells)("%s", (shell) => {
  test("the guide has a Clean up block", () => {
    expect(cleanup).toMatch(/rm -rf/u);
  });

  test("never signals SITE, APP, VITE or STUB in a fresh shell", () => {
    const state = stage();
    const pid = String(state.decoy);

    const result = spawnSync(shell, ["-c", cleanup], {
      cwd: state.repo,
      encoding: "utf8",
      timeout: 30_000,
      env: {
        HOME: state.root,
        PATH: `${state.bin}:${process.env.PATH ?? ""}`,
        REPO: state.repo,
        RUN: state.run,
        WORK: state.work,
        EVIDENCE: state.evidence,
        PORTLESS_STATE_DIR: join(state.run, "portless"),
        SITE: pid,
        APP: pid,
        VITE: pid,
        STUB: pid,
      },
    });

    expect(isAlive(state.decoy)).toBe(true);
    expect(existsSync(state.calls) ? readFileSync(state.calls, "utf8") : "").not.toMatch(
      /proxy stop/u,
    );
    expect(result.stdout).not.toMatch(success);
    expect(existsSync(state.run)).toBe(true);
    expect(existsSync(state.work)).toBe(true);
  });
});
