# Changelog

## [5.1.0](https://github.com/aranlucas/react-hook-form-mantine/compare/v5.0.0...v5.1.0) (2027-01-01)


### Features

* preserve group and item syntax in bindFields ([#154](https://github.com/aranlucas/react-hook-form-mantine/issues/154)) ([7a28b68](https://github.com/aranlucas/react-hook-form-mantine/commit/7a28b685283ad2b53b95a0e1d7f2a196208ed80e))


### Bug Fixes

* infer picker change values from the selection mode ([#156](https://github.com/aranlucas/react-hook-form-mantine/issues/156)) ([bb0abf4](https://github.com/aranlucas/react-hook-form-mantine/commit/bb0abf4cefc7ee71832d5a8b0010929788f815bc))
* lock disabled pickers and mark inputs invalid without a message ([#160](https://github.com/aranlucas/react-hook-form-mantine/issues/160)) ([9723a7a](https://github.com/aranlucas/react-hook-form-mantine/commit/9723a7a973e50f22fdebda7cf9821581267eef84))
* surface radio errors and keep form values authoritative ([#150](https://github.com/aranlucas/react-hook-form-mantine/issues/150)) ([bb11b1b](https://github.com/aranlucas/react-hook-form-mantine/commit/bb11b1bd868179f8cfe5f04e4b45bb7bff9c6684))
* validate ChipGroup when a chip loses focus ([#153](https://github.com/aranlucas/react-hook-form-mantine/issues/153)) ([36f2363](https://github.com/aranlucas/react-hook-form-mantine/commit/36f236311b046d7e6dfbcd4c5cb200e3aec6017d))

## [5.0.0](https://github.com/aranlucas/react-hook-form-mantine/compare/v4.2.0...v5.0.0) (2026-12-26)


### ⚠ BREAKING CHANGES

* require react-hook-form 7.67.0 for controller options ([#133](https://github.com/aranlucas/react-hook-form-mantine/issues/133))

### Features

* bind inputs to a form once with bindFields ([#140](https://github.com/aranlucas/react-hook-form-mantine/issues/140)) ([a08037c](https://github.com/aranlucas/react-hook-form-mantine/commit/a08037cc597d04983403d43e9d08aec548f116c7))


### Bug Fixes

* require react-hook-form 7.67.0 for controller options ([#133](https://github.com/aranlucas/react-hook-form-mantine/issues/133)) ([fb99376](https://github.com/aranlucas/react-hook-form-mantine/commit/fb99376cc9d57764e5d2c5db0ece0e035cbc3f6a))
* skip redrawing bound inputs when the form re-renders ([#143](https://github.com/aranlucas/react-hook-form-mantine/issues/143)) ([a0f887a](https://github.com/aranlucas/react-hook-form-mantine/commit/a0f887ade269f3878157cb9572d38bc9a57e6579))
* **verify:** stop only the proxy that this run started ([#146](https://github.com/aranlucas/react-hook-form-mantine/issues/146)) ([35779f7](https://github.com/aranlucas/react-hook-form-mantine/commit/35779f7f8b78e19eeb054d02390b95d079c602ee))

## [4.2.0](https://github.com/aranlucas/react-hook-form-mantine/compare/v4.1.6...v4.2.0) (2026-12-23)


### Features

* export useFieldController, add pnpm check, move releases to release-please ([#127](https://github.com/aranlucas/react-hook-form-mantine/issues/127)) ([9e2a1cb](https://github.com/aranlucas/react-hook-form-mantine/commit/9e2a1cb8e9a97cb2db9f7231a7b1e4ad920a4ac9))

## [4.1.0](https://github.com/aranlucas/react-hook-form-mantine/compare/v4.0.3...v4.1.0) (2026-10-05)

### Features

- **storybook:** rebuild Storybook on 10.6 with docs, tests, theming and PR previews ([#71](https://github.com/aranlucas/react-hook-form-mantine/issues/71)) ([06aa648](https://github.com/aranlucas/react-hook-form-mantine/commit/06aa6481a32538151d212224dcb1652e842212c9)), closes [#pages](https://github.com/aranlucas/react-hook-form-mantine/issues/pages) [#pages](https://github.com/aranlucas/react-hook-form-mantine/issues/pages)

## [4.0.3](https://github.com/aranlucas/react-hook-form-mantine/compare/v4.0.2...v4.0.3) (2026-10-05)

### Bug Fixes

- **ci:** deploy Storybook from main and quiet picker test warnings ([#68](https://github.com/aranlucas/react-hook-form-mantine/issues/68)) ([7046d60](https://github.com/aranlucas/react-hook-form-mantine/commit/7046d609fe051242fbe7b7ce408a6c0c5bf3d719))

## [4.0.2](https://github.com/aranlucas/react-hook-form-mantine/compare/v4.0.1...v4.0.2) (2026-10-05)

### Bug Fixes

- keep pnpm 12 lockfiles compatible with Vercel ([#43](https://github.com/aranlucas/react-hook-form-mantine/issues/43)) ([930e4a6](https://github.com/aranlucas/react-hook-form-mantine/commit/930e4a6c7a9299b3e453a7bf134f91ea8e1ee140))
- merge user refs and compose controller props in useFieldController ([#67](https://github.com/aranlucas/react-hook-form-mantine/issues/67)) ([870aeff](https://github.com/aranlucas/react-hook-form-mantine/commit/870aeffc4077a102eee7997f8b5d07def5c483d1))
- preserve form lifecycle in Mantine wrappers ([#65](https://github.com/aranlucas/react-hook-form-mantine/issues/65)) ([0869c6f](https://github.com/aranlucas/react-hook-form-mantine/commit/0869c6f280f5a6f4fdb2f567031ac937c9e786ab))

## [4.0.1](https://github.com/aranlucas/react-hook-form-mantine/compare/v4.0.0...v4.0.1) (2026-07-03)

### Bug Fixes

- regenerate lockfile and disable pnpm supply-chain checks for CI ([f59e788](https://github.com/aranlucas/react-hook-form-mantine/commit/f59e7883910c336063ab24cba80f60e8969c6fde))

# [4.0.0](https://github.com/aranlucas/react-hook-form-mantine/compare/v3.1.3...v4.0.0) (2026-07-01)

- feat!: finish v4 migration ([a948d24](https://github.com/aranlucas/react-hook-form-mantine/commit/a948d244cc87bae2adf9526e9eb6bdb9b9d01baa))

### Bug Fixes

- add trailing slash to publishConfig registry to enable OIDC trusted publishing ([0cb2f39](https://github.com/aranlucas/react-hook-form-mantine/commit/0cb2f39f3dd41adbcc1a21c7937dae33330a67f9))
- clear NODE_AUTH_TOKEN in release step to enable OIDC trusted publishing ([93f7c67](https://github.com/aranlucas/react-hook-form-mantine/commit/93f7c673adef3884d5fb056691f16180bea3fdb9))
- split storybook pages preview deploy ([dd24438](https://github.com/aranlucas/react-hook-form-mantine/commit/dd2443813ee41bbdb3e220c73805de0859184afd))
- use package manager pnpm version in ci ([b61dce1](https://github.com/aranlucas/react-hook-form-mantine/commit/b61dce12949825138e0175b6fade50e800fcf5d4))

### Features

- add AlphaSlider and HueSlider wrappers ([c5eeb20](https://github.com/aranlucas/react-hook-form-mantine/commit/c5eeb2052ec5259ae0282ad0f35b319c315f317b))

### BREAKING CHANGES

- v4 release with updated peer dependencies (Mantine v9, React v19)

# [3.2.0](https://github.com/aranlucas/react-hook-form-mantine/compare/v3.1.3...v3.2.0) (2026-07-01)

### Bug Fixes

- add trailing slash to publishConfig registry to enable OIDC trusted publishing ([577d0ee](https://github.com/aranlucas/react-hook-form-mantine/commit/577d0eead436bc90726ef1a0e15f14d8648fd1ef))
- clear NODE_AUTH_TOKEN in release step to enable OIDC trusted publishing ([89133d2](https://github.com/aranlucas/react-hook-form-mantine/commit/89133d2ec25ec5f5b7b71396d7c6a8a99dba3cca))
- split storybook pages preview deploy ([f749157](https://github.com/aranlucas/react-hook-form-mantine/commit/f7491572322eb143bb6f92b057608fa56b5f0b28))
- use package manager pnpm version in ci ([e0bf8db](https://github.com/aranlucas/react-hook-form-mantine/commit/e0bf8db76a0b8b1a4b8b12778139d6cbc765c647))

### Features

- add AlphaSlider and HueSlider wrappers ([c5eeb20](https://github.com/aranlucas/react-hook-form-mantine/commit/c5eeb2052ec5259ae0282ad0f35b319c315f317b))
