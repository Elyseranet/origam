# origam

A Vue 3 design system with multi-theme design tokens, CSS-first components
and TypeScript types.

> 📖 **Full documentation & interactive theme builder:**
> [https://origam.dev](https://origam.dev) *(coming soon)* ·
> [GitHub repository](https://github.com/Elyseranet/origam)

## Installation

```bash
npm install origam      # or: pnpm add origam, or: yarn add origam
```

| Peer dependency | Required | Used by                       |
|-----------------|----------|-------------------------------|
| `vue`           | `^3.5`   | Always.                       |
| `sass`          | `^1.70`  | Build — components ship SCSS. |
| `vue-i18n`      | optional | Locale composable.            |
| `vue-router`    | optional | Link components.              |
| `shiki`         | optional | `OrigamCode` syntax highlight.|

## Quick start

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

```vue
<template>
  <origam-btn color="primary" text="Save" />
</template>
```

### Nuxt

The package ships an official Nuxt module:

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['origam/nuxt']
})
```

The module is **lite by default** (#1130): only the components a template uses
are bundled, with their CSS, and the entry stylesheet no longer carries every
component's CSS (3 components: 1.29 MB -> 153 KB raw, 164 KB -> 18 KB gzip).
Consequences: directives are not registered globally, and the MDI icon font is
opt-in. The icons components set themselves are embedded SVG and need no font;
to use your own `mdi-*` names, add `css: ['@mdi/font/css/materialdesignicons.css']`
(or pass SVG icons). Set
`origam: { lite: false }` to get the full build back.

`autoImport` (default `true`) registers components and composables as Nuxt
auto-imports. Use `'components'` when your app has composables of its own
under the same names (`useTheme`), or `false` to register nothing.

## Theming

- **Multi-theme, two axes** — `data-theme` (brand) × `data-mode`
  (light/dark), driven by design tokens (`primitive → semantic →
  component` tiers). `prefers-color-scheme` is honoured in auto mode.
- **Props-first** — a theme is an object configuring **component props
  first** (variant, rounded, density, elevation, …), then semantic
  tokens; raw CSS vars are the last resort.
- **CSS-first components** — modern CSS (`grid`, `:has()`, container
  queries, `color-mix()`) before JavaScript, with feature-detection
  fallbacks.

Token stylesheets are exposed as dedicated entries: `origam/styles`
(full aggregate), `origam/tokens/css/*` and `origam/tokens/scss/*`
(granular), plus typed sub-exports (`origam/components`,
`origam/composables`, `origam/enums`, `origam/types`, …).

### Token sheets in server rendering

Load the token sheets as **stylesheets**, never inlined into the HTML. Each
sheet weighs about 200 KiB (≈30 KiB gzipped): inlined, it is resent with every
page and never cached. The Nuxt module already serves them as one hashed,
long-cached `.css` file.

Wiring `origam/core` + `origam/ssr` yourself, keep the same shape — let the
bundler emit the file and link it, rather than `?inline` + a `<style>` tag:

```ts
// Vite: a hashed, cacheable URL for the dark sheet, linked only in dark mode
import darkTokensHref from 'origam/tokens/css/dark-pinned?url'

useHead({ link: [{ rel: 'stylesheet', href: darkTokensHref }] })
```

## Syntax highlighting (`OrigamCode`)

`shiki` is an optional peer dependency. The Nuxt module wires it up for you.
Outside Nuxt, install `shiki` and hand `createOrigam` a loader your bundler
can resolve — the default bare `import('shiki')` is left untouched by the
bundler and fails in the browser (without `shiki`, code renders plain):

```ts
import { createOrigam } from 'origam'

const origam = createOrigam({
  code: { highlighter: () => import('shiki') }
})
```

## Links

- [Documentation & theme builder](https://origam.dev) *(coming soon)*
- [Changelog](https://github.com/Elyseranet/origam/blob/main/CHANGELOG.md)
- [Issues](https://github.com/Elyseranet/origam/issues)

## License

[MIT](https://github.com/Elyseranet/origam/blob/main/LICENSE) © Prioul Arnaud

Embedded icons come from Material Design Icons (Apache-2.0), see
[ATTRIBUTION.md](https://github.com/Elyseranet/origam/blob/main/packages/ds/ATTRIBUTION.md).
