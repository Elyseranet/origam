/**
 * doc-extract.const.ts — static tables of the API-Reference extractor (scripts/extract.mjs, scripts/extract-vue.mjs).
 */

/**
 * The eight families of the API Reference, and where each one is read from.
 *
 * `components` is the odd one out: its source is a `.vue` SFC, not a `.ts`, and
 * its public surface is declared by macros that merely NAME an interface. It
 * carries `vue: true` and is handled by `extract-vue.mjs`; `listSourceFiles`
 * and `extractFile` do not apply to it.
 */
export const DOMAINS = {
    enums: { dir: 'enums', glob: '.enum.ts', kind: 'enum' },
    interfaces: { dir: 'interfaces', glob: '.interface.ts', kind: 'interface' },
    consts: { dir: 'consts', glob: '.const.ts', kind: 'const' },
    utils: { dir: 'utils', glob: '.util.ts', kind: 'util' },
    composables: { dir: 'composables', glob: '.composable.ts', kind: 'composable' },
    types: { dir: 'types', glob: '.type.ts', kind: 'type' },
    directives: { dir: 'directives', glob: '.directive.ts', kind: 'directive' },
    components: { dir: 'components', glob: '.vue', kind: 'component', vue: true },
}

/** Domains whose source is a `.ts` file the TypeScript Program can compile. */
export const TS_DOMAINS = Object.keys(DOMAINS).filter(k => !DOMAINS[k].vue)

/**
 * Families read as FUNCTIONS — one extraction path, two kinds. A composable is
 * a util that happens to live under `composables/` and to hand back an object.
 */
export const FN_KINDS = new Set(['util', 'composable'])

/** Slug style historically used per domain. */
export const SLUG_STYLE = {
    enums: 'standard',
    interfaces: 'percap',
    consts: 'standard',
    utils: 'standard',
    composables: 'standard',
    types: 'standard',
    directives: 'standard',
    components: 'standard',
}

/**
 * A payload-less emit is labelled `void`, which is the majority convention in
 * the curated data (25 rows against 6 spelled `—`). Normalising the 6 is an
 * update of 6 cells, not a loss.
 */
export const NO_PAYLOAD = 'void'

/** A slot that takes no slot-props is labelled `—` — the curated convention. */
export const NO_SLOT_PROPS = '—'

/**
 * Composable files catalogued although they export no `use…` function (#1772): the first exported function
 * stands for the file. An explicit list, because the other files in that case export internals
 * (`themedPropKeysUnion`, `createIcons`) that must not become public pages without an editorial decision.
 */
export const COMPOSABLE_FILES_WITHOUT_USE_EXPORT: ReadonlyArray<string> = ['PasswordField/passwordStrength.composable.ts', 'Icon/iconsFull.composable.ts']

/**
 * Exports kept for the unit tests, never for a consumer (`_resetThemeForTesting`, `__clearQrCodeCache`, `resetCodeHighlighterForTesting`…):
 * a leading underscore or a `ForTesting` suffix. They get no section on a composable page (#602 #603 #604).
 */
export const COMPOSABLE_TEST_HOOK = /^_|ForTesting$/

/** Marks an icon default drawn as an embedded SVG path (#2098); the page translates it. */
export const EMBEDDED_SVG_SUFFIX = ' (embedded SVG)'

/** Icon behind an SVG path written inline in a constant (#2098), by constant and key. */
export const EMBEDDED_SVG_NAMES: Record<string, Record<string, string>> = {
    MDI_CORE_ALIASES: {
        'success': 'mdi-check-circle',
        'info': 'mdi-information',
        'warning': 'mdi-alert-circle',
        'error': 'mdi-close-circle'
    },
    EMPTY_STATE_PRESET_CONFIG: {
        '[EMPTY_STATE_PRESET.NO_DATA]': 'mdi-database-off-outline',
        '[EMPTY_STATE_PRESET.NO_RESULTS]': 'mdi-magnify-close',
        '[EMPTY_STATE_PRESET.ERROR]': 'mdi-alert-circle-outline',
        '[EMPTY_STATE_PRESET.OFFLINE]': 'mdi-wifi-off',
        '[EMPTY_STATE_PRESET.LOCKED]': 'mdi-lock-outline'
    }
}
