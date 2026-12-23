## Scripts: native first

Before adding a script file (`scripts/`, `bin/`, `tools/`, root `*.sh|*.py|*.mjs`) or a package script that runs one, take the first rung that works:

1. A flag or subcommand of a tool the repo already uses (`<tool> --help`).
2. Declarative config for that tool (`vite.config.ts`, `vitest.config.ts`, `.storybook/main.ts`, `oxfmt.config.ts`, `pnpm-workspace.yaml`).
3. A maintained plugin for that tool.
4. A one-line package.json script that calls a native command.
5. A test in the existing runner (Vitest unit or Storybook projects), for anything that asserts.
6. A custom script, only for behavior specific to this repo. Its first comment names the native rung it couldn't use and why. It has a test in the existing runner, and the PR that adds it quotes that comment.

## Code: libraries first

Before hand-writing general-purpose code, use a well-maintained library: actively released, widely adopted, typed, and a fit for this stack. Reach for one already in the dependencies first. Write custom code for domain logic and for the glue no library covers. A PR that adds a dependency says why it was picked; a PR that hand-writes something a library covers names the library and why it didn't fit.

- Form field bindings in this library → React Hook Form `useController` through `src/internal/useFieldController.ts`; keep the Mantine adapter behavior here.
- Input controls and date pickers → `@mantine/core` and `@mantine/dates`.
- Composing field and forwarded refs → `merge-refs`.
- Example form validation → `zod` with `@hookform/resolvers/zod` `zodResolver`.

## Tests: protect observable contracts

- Before adding a test, identify the specific behavior, a credible mistake it should catch, and an independently justified expected result.
- Prefer small, fast, reliable tests whose failures identify the broken behavior. Use integration/E2E tests for interactions isolated tests cannot establish.
- Do not reproduce implementation logic in assertions or mocks.
- Protect contracts, not incidental internal structure.
- Distinguish temporary development scaffolding from checks worth maintaining.
- Never delete or weaken a failing test just to make the suite pass.

## Verify locally

Run `pnpm check` (about 15 s warm, needs Chromium: `pnpm exec playwright install --only-shell chromium`). It covers format, lint, typecheck, all Vitest projects (including a test of the packed tarball), build, the `nodenext` dist types check and E2E. It does not cover the CI `peer-floor` job or `pnpm build-storybook`. Use `pnpm test:watch`, never bare `vitest`, which hangs in watch mode.

## Releasing

Releases use [release-please](https://github.com/googleapis/release-please) from `.github/workflows/release.yml` (keep that file name: npm trusted publishing is bound to it). Every push to main updates a release PR from the Conventional Commits since the last tag. Merging that PR creates the tag, the changelog and the GitHub release, and the same workflow then publishes to npm. This repo squash-merges, so the PR title becomes the commit subject: it must be a Conventional Commit (`feat:`, `fix:`, `docs:` ...), and only `feat:`, `fix:` and breaking changes release anything. The release PR is opened with `GITHUB_TOKEN`, so a maintainer must approve the workflow runs on it on the PR page before its required checks run and it can merge.
