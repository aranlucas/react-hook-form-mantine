## Verification

Run `pnpm check` (about 15 s warm; needs Chromium: `pnpm exec playwright install --only-shell chromium`). It does not cover the CI `peer-floor` job (lowest Mantine versions) or `pnpm build-storybook`. Use `pnpm test:watch`, never bare `vitest`, which hangs in watch mode.

`.pnpmfile.cjs` gives Storybook's docgen packages TypeScript 6 because they need the compiler API that TypeScript 7 doesn't provide.

## Conventions

- **Scripts:** before adding a script file, or a package script that runs one, try in order: an existing tool's flag, its declarative config, a maintained plugin, a one-line package.json command, a Vitest test. A custom script is only for repo-specific behavior: its first comment names the native option it couldn't use and why, it has a test, and the PR quotes that comment.
- **Libraries:** prefer a maintained, typed library over hand-written general-purpose code, starting with existing dependencies. A PR that adds one says why it was picked; a PR that hand-writes what a library covers names the library and why it didn't fit. Bind fields with React Hook Form's `useController` through `src/internal/useFieldController.ts`, and keep Mantine adapter behavior there. Compose refs with `merge-refs`.
- **Tests:** before adding one, name the behavior, a credible mistake it catches, and an independently justified expected result. Assert on observable contracts, and do not mirror implementation logic in assertions or mocks. Use integration/E2E tests only for interactions isolated tests cannot establish. Remove temporary scaffolding.
- Never delete or weaken a failing test just to make the suite pass.

## Releasing

- Keep the file name `.github/workflows/release.yml`: npm trusted publishing is bound to it.
- PRs are squash-merged, so the PR title must be a Conventional Commit. Only `feat:`, `fix:` and breaking changes release anything.
- Merging the release-please PR publishes to npm. A maintainer must first approve the workflow runs on that PR's page, because it is opened with `GITHUB_TOKEN`.
