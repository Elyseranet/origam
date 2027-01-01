import type { InjectionKey } from 'vue'

import { CODE_LANG } from '../../enums/Code/code.enum'

import type { ICodeOptions } from '../../interfaces/Code/code.interface'

/**
 * Languages bundled with the default shiki highlighter. Keep this list and
 * the `langs` argument of `createHighlighter()` in lockstep — see
 * `code.composable.ts`.
 */
export const SUPPORTED_LANGS: ReadonlyArray<CODE_LANG> = Object.freeze([
    CODE_LANG.PLAINTEXT,
    CODE_LANG.VUE,
    CODE_LANG.TS,
    CODE_LANG.JS,
    CODE_LANG.TSX,
    CODE_LANG.JSX,
    CODE_LANG.SCSS,
    CODE_LANG.CSS,
    CODE_LANG.JSON,
    CODE_LANG.BASH,
    CODE_LANG.HTML,
    CODE_LANG.XML,
    CODE_LANG.YAML,
    CODE_LANG.MD
])

/**
 * Maximum entries kept by the per-singleton LRU cache. 64 is large enough
 * for a page that renders dozens of small snippets, small enough that the
 * memory footprint stays under ~1 MB of pre-rendered HTML.
 */
export const CODE_CACHE_MAX_ENTRIES = 64

/**
 * Shiki themes used by `useCode`.
 *
 * ⛔ #535 — `github-light` / `github-dark` (the previous pair) fail WCAG AA
 * (4.5:1) on several token categories REGARDLESS of the surface they sit on:
 * measured against a background as light as pure `#ffffff`, the `github-light`
 * "parameter/property" hue (`#e36209`) tops out at 3.49:1 — it cannot reach
 * 4.5:1 by darkening or lightening the background alone, because the DS has
 * no per-syntax-category token to recolour it (Shiki paints via its own
 * `--shiki-light`/`--shiki-dark` inline vars, see `code.composable.ts`).
 * `keyword`/`comment`/`tag` were close misses (~3.9–4.4:1) for the same
 * reason. `github-light-high-contrast` / `github-dark-high-contrast` are
 * shiki's own accessibility-tuned variants of the same GitHub palette
 * (bundled by shiki, zero extra bytes — swapping one theme name for another).
 * Re-measured (Node, shiki 4.3.1, `codeToHtml` output — no DOM/var()
 * involved, these are the theme's literal per-token hex, see #535 PR):
 * worst case across all 8 token categories × 7 marketing brand surfaces ×
 * both modes is 4.23:1 (light, "comment" on 3 tinted brand backgrounds) —
 * closed by the companion `--origam-color__surface---raised` background fix
 * below (worst case then 4.77:1 light / 5.79:1 dark, Playwright-verified
 * against the built Histoire `OrigamCode` story).
 */
export const CODE_LIGHT_THEME = 'github-light-high-contrast'
export const CODE_DARK_THEME = 'github-dark-high-contrast'

/**
 * Default values used by `OrigamCode`. Centralised so the story / docs /
 * tests pull the same constants and any future drift stays visible.
 */
export const CODE_DEFAULTS = Object.freeze({
    lang: CODE_LANG.PLAINTEXT,
    lineNumbers: false,
    copyable: true,
    wrap: false,
    format: false,
    /**
     * Feedback duration for the "Copied!" pill, in ms. Matches the
     * snackbar default so the visual rhythm stays consistent.
     */
    copyFeedbackDurationMs: 2000
} as const)

/*********************************************************
 * ORIGAM_CODE_KEY
 *
 * @description
 * Provide/inject key for the `code` block of `createOrigam()`'s options
 * (`ICodeOptions` — today just `highlighter`). `useCode()` reads it via
 * `inject(ORIGAM_CODE_KEY)` — optional on purpose: an app that never calls
 * `createOrigam({ code })`, or that never installs the plugin at all, gets
 * `undefined` and `loadHighlighter()` falls back to the DS's own
 * `import('shiki')` path unchanged. See `code.composable.ts`.
 ********************************************************/
export const ORIGAM_CODE_KEY: InjectionKey<ICodeOptions> = Symbol.for('origam:code')

/*********************************************************
 * Default code icons
 *
 * @description
 * SVG paths from @mdi/js 7.4.47 (Apache-2.0), see ATTRIBUTION.md. Embedded so the
 * icons show without the MDI font (#2098).
 ********************************************************/
export const CODE_CHECK_ICON = 'M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z'
export const CODE_CONTENT_COPY_ICON = 'M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z'
