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
const knownNames = new Set(CATALOG_COMPONENT_NAMES)
const fixtureNames = Object.keys(BENCH_FIXTURES)
const isKnown = (name: string) => knownNames.has(name) || (bench && isBenchName(name, fixtureNames))
const external = resolveExternalScene(params, isKnown, catalogNameOfTag)
const extraDefinitions = external.status === 'scene' ? await loadCatalogDefinitions(collectComponentNames(external.scene.roots).filter(name => knownNames.has(name))) : []

if (bench) {
    document.documentElement.setAttribute('data-theme', 'light')
    await import('@mdi/font/css/materialdesignicons.css')
}

createApp(HostApp, { external, extraDefinitions, bench, fixtures: BENCH_FIXTURES }).use(createOrigam(bench ? { themes: origamTheme, code: { highlighter: BENCH_SHIKI_LOADER } } : undefined)).mount('#app')
