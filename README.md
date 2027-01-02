# origam

[![npm](https://img.shields.io/npm/v/origam.svg)](https://www.npmjs.com/package/origam)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![build](https://img.shields.io/badge/build-passing-brightgreen.svg)](#)

A Vue 3 design system built on modern CSS, design tokens, and a CSS-first
philosophy. Multi-theme out of the box, token-driven utility classes, and
~80 production-ready components.

This repository is a **monorepo** that works with **npm, pnpm and yarn
workspaces**. The published package (`origam` on npm) lives in
`packages/ds/`; the surrounding packages host the playground (component test bench),
end-to-end tests and the marketing site.

---

## Installation (as a consumer)

```bash
npm install origam      # or: pnpm add origam, or: yarn add origam
```

Peer dependencies — pulled in by default, but you can dedupe in your app:

| Package      | Required | Used by                       |
|--------------|----------|-------------------------------|
| `vue`        | `^3.5`   | Always.                       |
| `sass`       | `^1.70`  | Build — components ship SCSS. |
| `vue-i18n`   | `^11.1`  | Optional — locale composable. |
| `vue-router` | `^4.5 \|\| ^5`   | Optional — link components.   |

Node 24 (see [`.nvmrc`](./.nvmrc)) is what the repo is developed and built
with; the published package declares `engines.node >= 22`. Consumers only
need Vue 3.5+ at runtime.

Wondering what the `2.x` version number means, or how often releases break
things? See the [stability and versioning policy](http://origam.dev.elysera.net/stability).

---

## Quick start

### 1. Register the plugin

```ts
// main.ts
import { createApp } from 'vue'
import { createOrigam } from 'origam'

import 'origam/tokens/css/primitive'
import 'origam/tokens/css/light'
import 'origam/tokens/css/utilities'

import App from './App.vue'

const origam = createOrigam()

createApp(App).use(origam).mount('#app')
```

`createOrigam()` accepts an options bag (`icons`, `locale`, `display`,
`date`, `goTo`, `aliases`, `components`, `directives`, `ssr`, `blueprint`).
All keys are optional — the defaults register every component and every
directive globally.

### 2. Use a component

```vue
<template>
  <OrigamBtn intent="primary" @click="onClick">
    Save
  </OrigamBtn>
</template>

<script setup lang="ts">
const onClick = () => console.log('clicked')
</script>
```

Tokenised props (`intent`, `rounded`, `elevation`, `size`) emit
utility classes (`.origam--bg-primary`, `.origam--shadow-md`, ...).
Custom values (`color="#ff0080"`) fall back to inline styles. See the
[classes-first conventions](./CLAUDE.md) section in `CLAUDE.md` for
details.

---

## Theming

origam ships three built-in modes: `light`, `dark`, and `auto`
(follows `prefers-color-scheme`).

### Static switch

```html
<html data-theme="dark">
```

Omit the attribute to fall back to `auto`. Brand themes are registered at
runtime as an `IOrigamTheme` object passed to `createOrigam()` (props
first, CSS vars only for what props can't express — see "Multi-theme" in
`CLAUDE.md`). A brand that needs its own stylesheet instead hand-writes a
`[data-theme="brand-{name}"]` block — there is no generator that emits
one from a token file.

### Runtime switch

```ts
import { useTheme } from 'origam'

const { theme, set, toggle } = useTheme()

set('dark')      // 'light' | 'dark' | 'auto' | 'brand-x'
toggle()         // cycles light <-> dark
```

`useTheme()` is a module-level singleton — every call shares the same
`Ref`, persisted in `localStorage` under `origam-theme`.

### Scoped override

```vue
<OrigamThemeProvider theme="dark">
  <OrigamCard>I am dark, even on a light page.</OrigamCard>
</OrigamThemeProvider>
```

Don't forget to import the matching token sheet (`origam/tokens/css/dark`)
once at boot — the provider only flips the `data-theme` attribute on the
sub-tree.

---

## Design tokens

Three tiers, in order of specificity:

| Tier         | Lives in                                                    | Example CSS variable                       |
|--------------|---------------------------------------------------------------|--------------------------------------------|
| Primitive    | `packages/ds/src/assets/css/tokens/primitive.css`             | `--origam-color-neutral-500`               |
| Semantic     | `packages/ds/src/assets/css/tokens/light.css` / `dark.css`    | `--origam-color-surface-default`           |
| Component    | `packages/ds/src/assets/css/tokens/light.css` / `dark.css`    | `--origam-btn---background-color`          |

Semantic tokens reference primitives. Components reference semantics. App
code should consume **semantic** tokens or component variables — never
primitives directly.

The `origam-utilities.css` sheet generates 66 utility classes
(`.origam--bg-*`, `.origam--color-*`, `.origam--shadow-*`,
`.origam--rounded-*`, ...) that map 1:1 to semantic tokens.

There is **no token build step**. The Tokens Studio / Style Dictionary
pipeline was removed on 2026-08-31; the stylesheets under
[`packages/ds/src/assets/css/tokens/`](./packages/ds/src/assets/css/tokens)
(and their SCSS twins) are now plain hand-maintained source that you edit
directly. See the "Design tokens" section of [`CLAUDE.md`](./CLAUDE.md).

---

## Components

Around 80 component families, all prefixed `Origam*`:

| Family       | Examples                                                                  |
|--------------|---------------------------------------------------------------------------|
| Forms        | `OrigamTextField`, `OrigamSelect`, `OrigamCheckbox`, `OrigamRadio`, `OrigamSwitch`, `OrigamSliderField`, `OrigamRatingField`, `OrigamDatePickerField`, `OrigamColorPickerField`, `OrigamFileField`, `OrigamPasswordField`, `OrigamOtpInputField`, `OrigamNumberField`, `OrigamForm` |
| Navigation   | `OrigamToolbar`, `OrigamBottomNav`, `OrigamBreadcrumb`, `OrigamDrawer`, `OrigamPagination`, `OrigamStepper`, `OrigamTreeview` |
| Layout       | `OrigamApp`, `OrigamMain`, `OrigamLayout`, `OrigamGrids`, `OrigamDivider`, `OrigamSystemBar` |
| Feedback     | `OrigamAlert`, `OrigamSnackbar`, `OrigamProgress`, `OrigamLoader`, `OrigamSkeleton`, `OrigamBadge`, `OrigamMessages` |
| Overlay      | `OrigamDialog`, `OrigamMenu`, `OrigamTooltip`, `OrigamSheet`, `OrigamContextualMenu`, `OrigamOverlay`, `OrigamConfirmWrapper` |
| Data         | `OrigamDataTable`, `OrigamDataList`, `OrigamTable`, `OrigamCarousel`, `OrigamTimeline`, `OrigamExpansionPanel`, `OrigamVirtualScroll`, `OrigamInfiniteScroll` |
| Display      | `OrigamCard`, `OrigamChip`, `OrigamAvatar`, `OrigamIcon`, `OrigamImg`, `OrigamKbd`, `OrigamTitle`, `OrigamLabel` |

The full catalogue lives in [`packages/ds/src/components/index.ts`](./packages/ds/src/components/index.ts).

---

## Composables

A library of ~80 composables. The ones you'll touch most often:

| Composable          | Purpose                                                            |
|---------------------|--------------------------------------------------------------------|
| `useTheme`          | Read / set / toggle the active theme.                              |
| `useColor`          | Resolve a tokenised intent into class + style outputs.             |
| `useBackgroundColor`| Same, scoped to `background-color`.                                |
| `useTextColor`      | Same, scoped to `color`.                                           |
| `useColorEffect`    | Hover / active / disabled state on top of `useColor`.              |
| `useRounded`        | Tokenised `border-radius`.                                         |
| `useElevation`      | Tokenised box shadow.                                              |
| `useBorder`         | Tokenised border width + color.                                    |
| `useSize`           | Tokenised dimensions.                                              |
| `useMargin`         | Tokenised margin (utility classes).                                |
| `usePadding`        | Tokenised padding (utility classes).                               |
| `useDensity`        | Density modifier (compact / comfortable / default).                |
| `useCssSupport`     | Reactive feature-detection — gate CSS paths vs JS fallbacks.       |
| `useDisplay`        | Reactive viewport / breakpoints.                                   |
| `useLocale`         | Locale provider (RTL-aware).                                       |
| `useGoTo`           | Smooth-scroll helper, configurable per-locale.                     |
| `useDefaults`       | Read the component-defaults injected by `<OrigamDefaultsProvider>`.|

Full list in [`packages/ds/src/composables/index.ts`](./packages/ds/src/composables/index.ts).

---

## CSS-first principle

origam treats modern CSS as a first-class platform. Container queries,
`:has()`, `color-mix()`, `subgrid`, `view-transition-name`, and
`aspect-ratio` are preferred over JS equivalents. Components branch to a
JS fallback **only** when feature detection fails:

```ts
const { css } = useCssSupport()

if (css.value.containerQueries) {
  // CSS path
} else {
  // ResizeObserver fallback
}
```

The full feature matrix lives in
[`packages/ds/src/composables/Commons/cssSupport.composable.ts`](./packages/ds/src/composables/Commons/cssSupport.composable.ts).
Never call `CSS.supports()` directly — always go through `useCssSupport()`
so the matrix stays auditable.

---

## Nuxt integration

origam ships an official Nuxt 3 / Nuxt 4 module as a sub-export — no
separate package to install. Add `'origam/nuxt'` to your `modules` and
get auto-imports for every component and composable, SSR-safe theme
resolution (cookie + `Sec-CH-Prefers-Color-Scheme` — no FOUC, no
hydration mismatch) and the right token stylesheets injected in order.

```ts
export default defineNuxtConfig({
    modules: ['origam/nuxt'],
    origam: {
        themes: ['light', 'dark'],
        defaultTheme: 'auto'
    }
})
```

If your app has a composable with the same name as one of origam's
(`useTheme`, …), keep the components and drop the composables with
`origam: { autoImport: 'components' }`. Import the origam composables you
need from `origam/composables`. `autoImport: false` registers nothing.

---

## Browser support

| Browser         | Minimum    |
|-----------------|------------|
| Chrome / Edge   | last 2     |
| Firefox         | last 2     |
| Safari          | 16+        |

Older browsers still receive a degraded but functional experience through
the `useCssSupport()` fallback paths. Building the package locally
requires **Node 24** (see [`.nvmrc`](./.nvmrc)).

---

## Repository layout

The repo is a monorepo (npm workspaces) with five packages.

| Package | Purpose | Published? |
|---|---|---|
| [`packages/ds`](./packages/ds) | Vue 3 design system — components, composables, tokens. | ✅ npm: `origam` |
| [`packages/marketing`](./packages/marketing) | Nuxt 4 marketing site (landing, showcase, playground). | private |
| [`packages/playground`](./packages/playground) | Playground and browser test bench of the components. | private |
| [`packages/tests`](./packages/tests) | Vitest (unit) + Playwright (e2e + a11y) suites. | private |

Cross-package dependencies use the plain `"*"` version range (no `workspace:*` protocol), so npm, pnpm and yarn all link the local package.
`packages/ds` is the only package published to npm; tags trigger
`release.yml` which publishes from that directory exclusively.

---

## Contributing

Engineering principles, naming conventions, the classes-first contract,
and the "test-as-you-build" rule live in [`CLAUDE.md`](./CLAUDE.md).
Token authoring is now direct editing of the stylesheets under
[`packages/ds/src/assets/`](./packages/ds/src/assets) — see the "Design
tokens" section of [`CLAUDE.md`](./CLAUDE.md).

### Local setup (~5 min on a fresh clone)

The repo declares `"workspaces": ["packages/*"]` (npm / yarn) and ships a
`pnpm-workspace.yaml`, so any of the three package managers works. Use **one**
manager per clone: mixing two in the same `node_modules/` is what the
`single-manager-tree` guard rejects.

| PM | Install | Run a script in a package |
|---|---|---|
| **npm** (reference — the CI and the release use it) | `npm ci` | `npm run <script> -w <pkg>` |
| **pnpm** | `pnpm install` | `pnpm -F <pkg> <script>` |
| **yarn** (4, `nodeLinker: node-modules`) | `yarn install` | `yarn workspace <pkg> <script>` |

Only `package-lock.json` is committed: it is the reference for the CI and for
publishing, and a single committed lock avoids three files drifting apart.
`pnpm-lock.yaml` and `yarn.lock` are git-ignored; pnpm and yarn users
regenerate theirs locally, and the CI installs with pnpm and yarn on every PR
(job `other-managers`) to prove those two paths keep working.

- **Node 24** (`nvm use`, from [`.nvmrc`](./.nvmrc)). On Node 22 the bundled
  npm 10 rejects the npm 11 lockfile; `npm i -g npm@11` fixes it.
- **yarn 4** must use the `node_modules` linker. The repo versions no
  `.yarnrc.yml`: export `YARN_NODE_LINKER=node-modules` (or put
  `nodeLinker: node-modules` in your own `.yarnrc.yml`) before
  `yarn install`.
- **One manager per tree.** If `npm run guards -w origam` fails on
  `single-manager-tree`, two managers have written into the same
  `node_modules/` (issue #382: duplicate physical copies of a package break
  Playwright). Recover with
  `rm -rf node_modules packages/*/node_modules`, then reinstall with a single
  tool.

```bash
git clone https://github.com/Elyseranet/origam.git
cd origam

npm ci

npm run build -w origam              # build the library
npm run dev -w @origam/playground    # playground (browser test bench: `-- --mode bench`)
npm run dev -w @origam/marketing     # http://localhost:3000 — marketing site
```

### Common commands

The root scripts delegate to a workspace package; the equivalent pnpm / yarn
invocation also works.

| Goal | npm | pnpm | yarn |
|---|---|---|---|
| Build the library | `npm run build -w origam` | `pnpm -F origam build` | `yarn workspace origam build` |
| Build every package | `npm run build --workspaces --if-present` | `pnpm -r build` | `yarn workspaces foreach -A run build` |
| Run unit tests | `npm run test:unit:run -w @origam/tests` | `pnpm -F @origam/tests test:unit:run` | `yarn workspace @origam/tests test:unit:run` |
| Run e2e tests | `npm run test:e2e -w @origam/tests` | (idem) | (idem) |
| Run a11y tests | `npm run test:a11y -w @origam/tests` | (idem) | (idem) |
| Lint (auto-fix) | `npm run lint:fix` | `pnpm run lint:fix` | `yarn lint:fix` |

See
[`CLAUDE.md`](./CLAUDE.md) → *Monorepo workflow* for the full convention
on adding deps and keeping the playground bench specs in sync with components.

---

## License

[MIT](./LICENSE) (c) 2024 Prioul Arnaud
