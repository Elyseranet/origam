import { createApp } from 'vue'
import { createOrigam } from 'origam'
import { origamTheme } from 'origam/themes'
import 'origam/styles'
import HostApp from './HostApp.vue'
import { catalogNameOfTag, CATALOG_COMPONENT_NAMES, loadCatalogDefinitions } from '../utils/Commons/catalog.util'
import { BENCH_FIXTURES, BENCH_SHIKI_LOADER } from '@bench-fixtures'
import { isBenchName } from '../utils/Commons/bench-scene.util'
import { collectComponentNames } from '../utils/Commons/scene-instance.util'
import { resolveExternalScene } from '../utils/Commons/scene-param.util'
import { BENCH_PARAM } from '../consts/Commons/scene-param.const'

/*
 * The standalone host — "a minimal page to open it" (lot 2, see README).
 * Installs the DS plugin so every `<origam-*>` tag the playground's
 * templates use resolves through global registration, exactly like any
 * other origam consumer (`packages/marketing`'s Nuxt module does the same
 * `createOrigam()` call). The playground itself never calls this — it
 * receives its theme as a PROP; only a HOST owns the plugin install.
 *
 * #1441 — a scene (`?scene=`) or a one-component shortcut (`?component=`)
 * is resolved BEFORE mounting, so the registry can be seeded with the
 * definitions it names. See README, "Pilotage externe".
 *
 * #1727 — `?bench=1` reproduces the frame Histoire gave every story
 * (`packages/stories/histoire.setup.ts`): the DS's own `origamTheme` (its
 * `components` block sets e.g. Btn's `size: 'small'`, which the e2e specs
 * assert), `data-theme="light"`, and the MDI icon font. Without the same
 * frame a migrated spec would measure a different render.
 */
const params = new URLSearchParams(window.location.search)
const bench = params.has(BENCH_PARAM)

// #1727 — before any `await`, as `histoire.setup.ts` did before the page's DOMContentLoaded: a spec that
// pins `data-theme` from its own DOMContentLoaded handler must run AFTER this write, never before it.
if (bench) document.documentElement.setAttribute('data-theme', 'light')
const knownNames = new Set(CATALOG_COMPONENT_NAMES)
const fixtureNames = Object.keys(BENCH_FIXTURES)
const isKnown = (name: string) => knownNames.has(name) || (bench && isBenchName(name, fixtureNames))
const external = resolveExternalScene(params, isKnown, catalogNameOfTag)
const extraDefinitions = external.status === 'scene' ? await loadCatalogDefinitions(collectComponentNames(external.scene.roots).filter(name => knownNames.has(name))) : []

if (bench) {
    await import('@mdi/font/css/materialdesignicons.css')

    // Histoire's own sandbox stylesheet (`@histoire/app` `style/sandbox.css`): a zero body margin and
    // the font stack `'Noto Sans Display', system-ui, sans-serif`, whose first family Histoire pulls
    // from Google Fonts. Without both, the page falls back to another face and every metric a spec
    // reads (a line height, a header-cell height) moves by a pixel or two (#1727 L5). The font is
    // awaited, bounded: offline the stack simply falls through, as it did in Histoire.
    const frame = document.createElement('style')
    frame.textContent = "@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Display&display=swap'); html { font-size: 1rem; font-family: 'Noto Sans Display', system-ui, sans-serif; } body { margin: 0; }"
    document.head.appendChild(frame)
    const fontReady = (async () => {
        // the @import is parsed asynchronously: wait for its @font-face to exist before asking for the face
        while (![...document.fonts].some(face => face.family.includes('Noto Sans Display'))) await new Promise(resolve => setTimeout(resolve, 50))
        await document.fonts.load("14px 'Noto Sans Display'")
    })().catch(() => undefined)
    await Promise.race([fontReady, new Promise(resolve => setTimeout(resolve, 5000))])
}

createApp(HostApp, { external, extraDefinitions, bench, benchQuiet: params.get(BENCH_PARAM) === 'quiet', fixtures: BENCH_FIXTURES }).use(createOrigam(bench ? { themes: origamTheme, code: { highlighter: BENCH_SHIKI_LOADER } } : undefined)).mount('#app')
