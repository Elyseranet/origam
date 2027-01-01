import type { ILocaleOptions } from './locale.interface'
import type { IOrigamTheme } from './theme.interface'

import type { TNuxtIconOptions } from '../../types/Icon/icon.type'

import type { TMode, TTheme } from '../../types/Commons/theme.type'

/**
 * Options passed by a consumer in `nuxt.config.ts` under the `origam` key.
 *
 * All fields are optional — the module applies sensible defaults (see
 * `DEFAULTS` in `src/nuxt/module.ts`). Themes are installed as runtime OBJECTS
 * (ADR-004): the module passes the `themes` array straight through to the
 * runtime config and on to `createOrigam` in the plugins, which inject each as
 * a name×mode scoped `--origam-*` block. The theme-invariant `primitive` +
 * `utilities` sheets are still loaded as CSS. Two orthogonal axes are resolved
 * SSR-side to avoid FOUC: the brand `theme` (cookie) and the color `mode`
 * (cookie, else the system `prefers-color-scheme` via `@media`).
 *
 * ADR-004 (Implemented): the DS ships exactly ONE neutral identity (the origam
 * baseline). Brand themes live in the consuming app (e.g. the marketing
 * package) and are passed here as `IOrigamTheme[]` objects authored in
 * semantic JSON — the DS no longer resolves preset names or ships brand
 * token sheets.
 */
export interface IOrigamNuxtModuleOptions {
    /**
     * Themes to install, as `IOrigamTheme` objects (one per brand×mode). The
     * objects are passed verbatim to `createOrigam`, which injects each as a
     * scoped CSS-var block — no pre-generated per-theme CSS file is loaded.
     * When omitted, `createOrigam` installs the DS built-in baseline (neutral identity).
     */
    themes?: IOrigamTheme[]

    /*********************************************************
     * locale
     *
     * @description
     * Locale of Origam's built-in strings (aria-labels, button labels, …), forwarded to `createOrigam({ locale })` by BOTH plugins (client and server) so the SSR markup and the hydration render agree.
     * @description
     * Must stay serialisable — it travels through `runtimeConfig`. `messages` is MERGED over the built-in `en` / `fr` catalogues: a site can supply a complete `ja`, or override a few `fr` keys. Origam does NOT follow `<html lang>`.
     * @description
     * The key list to translate is `origam/assets/locales/en.json`.
     *
     * @example
     * origam: { locale: { locale: 'ja', fallbackLocale: 'en', messages: { ja } } }
     ********************************************************/
    locale?: ILocaleOptions

    /*********************************************************
     * icons
     *
     * @description
     * `defaultSet` and `aliases` of `createOrigam({ icons })`, forwarded by BOTH plugins. Serialisable subset only (it travels through `runtimeConfig`): aliases are strings or path arrays, never components. `sets` (render functions) is NOT relayed — keep a manual plugin for custom icon sets.
     *
     * @example
     * origam: { icons: { aliases: { info: 'mdi-information-outline' } } }
     ********************************************************/
    icons?: TNuxtIconOptions

    /**
     * Theme (brand) applied when no cookie is set. Use `'auto'` to render no
     * `data-theme` attribute (the default brand).
     *
     * @default 'auto'
     */
    defaultTheme?: string

    /**
     * Color modes supported by the loaded token sheets. Used to validate the
     * resolved mode before applying it.
     *
     * @default ['light', 'dark']
     */
    modes?: string[]

    /**
     * Color mode applied when no cookie is set. `'light'` / `'dark'` pins it.
     * `'auto'` leaves it to the system: the server inlines both modes, the dark
     * one under `@media (prefers-color-scheme: dark)` (#1103).
     *
     * @default 'auto'
     */
    defaultMode?: string

    /**
     * Cookie name used to persist the user's chosen theme (brand) across
     * sessions.
     *
     * @default 'origam-theme'
     */
    cookieName?: string

    /**
     * Cookie name used to persist the user's chosen color mode across
     * sessions.
     *
     * @default 'origam-mode'
     */
    modeCookieName?: string

    /**
     * Cookie `max-age` in seconds (shared by the theme and mode cookies).
     *
     * @default 31_536_000 (1 year)
     */
    cookieMaxAge?: number

    /**
     * Register components and composables as Nuxt auto-imports. Disable if
     * you want to opt-out and import everything explicitly (or namespace
     * the imports to avoid conflicts with another design system).
     *
     * @default true
     */
    autoImport?: boolean

    /**
     * Inject the generated utility classes stylesheet (`origam-utilities.css`).
     * Keep it on unless the consumer ships their own utility layer.
     *
     * @default true
     */
    includeUtilities?: boolean

    /*********************************************************
     * lite (#1384)
     *
     * @description
     * Build the app with `createOrigamCore` instead of `createOrigam`: no `import *` of the components and directives, no MDI stylesheet. Themes, PROPS-FIRST, locale, display and SSR styles are unchanged; components come from Nuxt's on-demand auto-import, so only the ones a template uses are bundled.
     * @description
     * The icons components set themselves are embedded SVG. To use your own `mdi-*` names, add `@mdi/font/css/materialdesignicons.css` to `css` yourself, or pass SVG icons.
     * @description
     * #1911 — the entry stylesheet carries only the baseline tokens (semantic, primitive, and the component tokens the utilities sheet reads); each origam component brings its own component tokens with it, found in its SFC and in the DS modules it imports.
     * @description
     * Consequence: application CSS that reads a component token (`var(--origam-card---padding)`) on a page that never renders that component gets nothing, and its `var()` fallback applies. List the family in `lite: { includeTokens: ['card'] }` to keep it in the entry stylesheet; an unknown family fails the build.
     * @description
     * #1130 — `lite` is the DEFAULT. Set `lite: false` to get the previous full build: every component, every directive (globally registered) and the MDI stylesheet in the entry.
     *
     * @default true
     ********************************************************/
    lite?: boolean | IOrigamLiteOptions

    /*********************************************************
     * include (#1384)
     *
     * @description
     * Only meaningful with `lite` and `autoImport`: names of the components Nuxt may auto-import (`['OrigamBtn', 'OrigamTitle']`). When omitted, every component stays available on demand and only the ones a template uses are bundled. An unknown name fails the build.
     *
     * @default undefined
     ********************************************************/
    include?: string[]

    /**
     * Prefix applied to auto-imported components. Origam ships components
     * already prefixed `Origam*` so the default is an empty prefix — set
     * this to override if you need a custom namespace.
     *
     * @default 'Origam'
     */
    prefix?: string
}

/**
 * Shape of the public runtime config exposed by the module on
 * `useRuntimeConfig().public.origam`. The plugins read this at boot to install
 * the theme objects, resolve the active theme/mode, and configure the cookies.
 */
export interface IOrigamNuxtRuntimeConfig {
    /**
     * Installed `IOrigamTheme` objects, in install order. The plugins pass
     * these straight to `createOrigam` (no preset-name resolution — ADR-004).
     * A switcher derives its brand list from `useInstalledThemes()` rather than
     * from this payload.
     */
    themes: IOrigamTheme[]
    defaultTheme: string
    modes: string[]
    defaultMode: string
    cookieName: string
    modeCookieName: string
    cookieMaxAge: number
    locale?: ILocaleOptions
    icons?: TNuxtIconOptions
    /*********************************************************
     * lite (#1911)
     *
     * @description
     * The client plugin keeps the theme `<style>` blocks after the per-component token sheets.
     ********************************************************/
    lite?: boolean
}

/*********************************************************
 * IOrigamNuxtProvide
 *
 * @description
 * Shape of what the Nuxt plugins `provide` under `nuxtApp.$origam`.
 * @description
 * `mode` is `'auto'` when the colour mode is NOT pinned (#1103), otherwise the
 * pinned concrete mode.
 ********************************************************/
export interface IOrigamNuxtProvide {
    theme: TTheme
    mode: TMode
}

/*********************************************************
 * IOrigamLiteOptions (#1911)
 *
 * @description
 * Object form of the Nuxt `lite` option. `lite: {}` behaves as `lite: true`.
 * @description
 * `includeTokens`: component token families (the prefix after `--origam-`: `'card'`, `'btn-group'`) kept in the entry stylesheet even when no rendered component reads them. An unknown family fails the build and lists the valid names.
 ********************************************************/
export interface IOrigamLiteOptions {
    includeTokens?: string[]
}
