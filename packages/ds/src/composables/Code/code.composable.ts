import { inject } from 'vue'

import type { IUseCodeReturn } from '../../interfaces/Code/code.interface'
import type { TCodeLangOpen, TShikiHighlighter, TShikiHighlighterLoader, TShikiModule } from '../../types/Code/code.type'

import { CODE_CACHE_MAX_ENTRIES, CODE_DARK_THEME as DARK_THEME, CODE_LIGHT_THEME as LIGHT_THEME, ORIGAM_CODE_KEY, SUPPORTED_LANGS } from '../../consts/Code/code.const'
import { CODE_LANG } from '../../enums/Code/code.enum'

/*********************************************************
 * Shared shiki highlighter
 *
 * @description
 * shiki is heavy, so it is imported on the first `highlight()` call, limited
 * to `SUPPORTED_LANGS`, and its output is cached per code and language.
 *
 * @description
 * One highlighter serves the whole page. An app can supply its own module with
 * `createOrigam({ code: { highlighter } })`, for example `shiki/core` with a
 * JS regex engine. ⛔ That loader is read once, by the first `<origam-code>`
 * that mounts, and every other instance reuses its highlighter.
 *
 * @description
 * Both themes are embedded: shiki writes `--shiki-light` and `--shiki-dark` on
 * each token, without an inline `color`. The SCSS of the component picks one,
 * so a theme switch is pure CSS.
 ********************************************************/

let _highlighterPromise: Promise<TShikiHighlighter | null> | null = null
let _highlighterReady = false
/*********************************************************
 * shiki is an optional peer
 *
 * @description
 * When it is not installed, the import below throws and the code is shown
 * without colours.
 ********************************************************/
let _highlighterUnavailable = false
let _unavailableWarned = false
const _cache = new Map<string, string>()
let _unsupportedLangWarned = new Set<string>()

/*********************************************************
 * escapeHtml
 *
 * @description
 * For the path without shiki.
 ********************************************************/
function escapeHtml (s: string): string {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function makeCacheKey (code: string, lang: string): string {
    return `${lang}::${code}`
}

function lruGet (key: string): string | undefined {
    const hit = _cache.get(key)
    if (hit === undefined) return undefined
    /*********************************************************
     * Recently used entry
     *
     * @description
     * A `Map` keeps the insertion order, so inserting the entry again moves it
     * to the end.
     ********************************************************/
    _cache.delete(key)
    _cache.set(key, hit)
    return hit
}

function lruSet (key: string, value: string): void {
    if (_cache.size >= CODE_CACHE_MAX_ENTRIES) {
        /*********************************************************
         * Eviction
         *
         * @description
         * The first key of the `Map` is the least recently used.
         ********************************************************/
        const oldest = _cache.keys().next().value
        if (oldest !== undefined) _cache.delete(oldest)
    }
    _cache.set(key, value)
}

async function loadHighlighter (loader?: TShikiHighlighterLoader, langs?: ReadonlyArray<string>): Promise<TShikiHighlighter | null> {
    if (_highlighterUnavailable) return null
    if (_highlighterPromise) return _highlighterPromise

    /*********************************************************
     * Resolving `shiki`
     *
     * @description
     * Embed BOTH a light and a dark theme so the dual-colour CSS-var output
     * works without re-tokenising on theme switch — true on either branch
     * below.
     *
     * @description
     * `loader` branch — app-supplied module (`createOrigam({ code:
     * { highlighter } })`). We never touch the bare `'shiki'` specifier on
     * this branch, so the `@vite-ignore` reasoning below does not apply
     * here: whatever Rollup makes of the app's own loader is the app's own
     * bundler concern, not this DS's. The cast to `TShikiModule` is not
     * needed either — `TShikiHighlighterLoader` already returns one.
     *
     * @description
     * Default branch — dynamic import keeps shiki out of the initial
     * bundle. `/* @vite-ignore *\/` is REQUIRED for VitePress builds:
     * without it, Rollup follows the dep graph into shiki's WASM loader and
     * emits an invalid virtual chunk `wasm.!~{001}~.js` containing
     * `{ __proto__: null, default }` shorthand — `default` is a reserved
     * word so esbuild rejects the chunk during transpile. The comment tells
     * Vite to leave the specifier alone and load shiki at runtime via the
     * host's `import()` (Node ESM / browser native), which is exactly what
     * we want anyway since shiki is heavy and only needed once a code-block
     * actually renders. Still true on THIS branch — an app that never sets
     * `code.highlighter` still needs this.
     *
     * @description
     * The `as unknown as TShikiModule` cast on the default branch mirrors
     * the `highlighter as unknown as TShikiHighlighter` cast below: shiki's
     * OWN type narrows `themes` / `langs` to its bundled literal unions
     * (mutable arrays of `BundledTheme` / `BundledLanguage`), stricter than
     * — and not structurally assignable to — the deliberately loose
     * `TShikiModule` this DS exposes to a third-party loader. The runtime
     * shape is identical either way.
     ********************************************************/
    const raw = (async () => {
        const shiki: TShikiModule = loader
            ? await loader()
            : await import(/* @vite-ignore */ 'shiki') as unknown as TShikiModule

        const highlighter = await shiki.createHighlighter({
            themes: [LIGHT_THEME, DARK_THEME],
            langs: [...(langs ?? SUPPORTED_LANGS)]
        })
        _highlighterReady = true
        return highlighter as unknown as TShikiHighlighter
    })()

    /*********************************************************
     * @description
     * #1189 — the singleton stores the promise ALREADY carrying its
     * fallback. Storing the raw one handed every concurrent caller (an
     * import still in flight) the rejecting promise, so only the first
     * caller ever saw `null`.
     *
     * @description
     * Default shiki not installed (optional peer), or an app-supplied
     * loader rejected / its module lacks `createHighlighter` → degrade to
     * plain. Same fallback on both branches; only the warning differs.
     ********************************************************/
    _highlighterPromise = raw.catch((err: unknown) => {
        _highlighterUnavailable = true
        _highlighterPromise = null
        if (!_unavailableWarned) {
            _unavailableWarned = true
            console.warn(
                loader
                    ? '[origam] OrigamCode: the `highlighter` supplied to `createOrigam({ code })` ' +
                      'failed to load — rendering plain, unhighlighted code.'
                    : '[origam] OrigamCode: `shiki` is not installed — rendering plain, ' +
                      'unhighlighted code. Add `shiki` to your dependencies to enable ' +
                      'syntax highlighting.',
                err
            )
        }
        return null
    })
    return _highlighterPromise
}

/*********************************************************
 * resolveLang
 *
 * @description
 * #1180 — `lang` is no longer filtered when the consumer supplied a
 * `code.highlighter`: that highlighter, not the DS, knows which grammars it
 * can serve. The shiki try/catch in `highlight()` is the safety net.
 *
 * @description
 * Without a custom highlighter, the bundled set plus `code.langs` is what was
 * loaded, so anything else is folded onto plaintext up front.
 ********************************************************/
function resolveLang (lang: string, hasCustomHighlighter: boolean, extraLangs?: ReadonlyArray<string>): string {
    if (hasCustomHighlighter) return lang
    if ((SUPPORTED_LANGS as ReadonlyArray<string>).includes(lang)) return lang
    if (extraLangs?.includes(lang)) return lang
    if (!_unsupportedLangWarned.has(lang)) {
        _unsupportedLangWarned.add(lang)

        console.warn(
            `[origam] OrigamCode: lang="${lang}" is not in the bundled grammar set. ` +
            `Falling back to "${CODE_LANG.PLAINTEXT}". ` +
            `Supported: ${[...SUPPORTED_LANGS, ...(extraLangs ?? [])].join(', ')}. ` +
            `Add it with createOrigam({ code: { langs } }) or supply a code.highlighter.`
        )
    }
    return CODE_LANG.PLAINTEXT
}

/**
 * Singleton syntax highlighter backed by shiki, loaded lazily on the first highlight call to
 * keep the initial bundle small, with an LRU cache of the rendered HTML.
 *
 * `inject(ORIGAM_CODE_KEY)` below is called synchronously here, which is
 * only valid while THIS function runs during a component's `setup()`
 * (exactly how `OrigamCode.vue` calls it). `undefined` when no
 * `createOrigam({ code })` ancestor provided one (or none was installed at
 * all): `loadHighlighter()` then keeps its original `import('shiki')`
 * behaviour, unchanged.
 *
 * @example
 * ```ts
 * import { useCode } from 'origam/composables'
 *
 * // A shared shiki highlighter, created once for the whole app.
 * const { highlight, prime } = useCode()
 *
 * const render = async () => {
 *     await prime() // optional: loads the highlighter ahead of the first use
 *     return highlight('const answer = 42', 'ts') // HTML string
 * }
 * ```
 *
 * @example Highlight a snippet on mount
 * ```vue
 * <script setup lang="ts">
 * import { ref, onMounted } from 'vue'
 * import { useCode } from 'origam/composables'
 *
 * const { highlight } = useCode()
 * const html = ref('')
 *
 * onMounted(async () => {
 *   html.value = await highlight('const x = 42', 'typescript')
 * })
 * </script>
 *
 * <template>
 *   <pre><code v-html="html" /></pre>
 * </template>
 * ```
 *
 * @example Prime the highlighter eagerly
 * ```vue
 * <script setup lang="ts">
 * import { useCode } from 'origam/composables'
 *
 * const { prime, isReady } = useCode()
 *
 * // Load shiki as soon as the component mounts so the first
 * // highlight() call is instant.
 * prime()
 * </script>
 * ```
 */
export function useCode (): IUseCodeReturn {
    const codeOptions = inject(ORIGAM_CODE_KEY)
    const highlighterLoader = codeOptions?.highlighter
    const customLangs = codeOptions?.langs

    async function highlight (
        code: string,
        lang: TCodeLangOpen
    ): Promise<string> {
        const resolvedLang = resolveLang(lang, highlighterLoader !== undefined, customLangs)
        const key = makeCacheKey(code, resolvedLang)
        const cached = lruGet(key)
        if (cached !== undefined) return cached

        const highlighter = await loadHighlighter(highlighterLoader, customLangs)
        if (!highlighter) {
            /*********************************************************
             * Without shiki
             *
             * @description
             * The code is escaped. `paintIntoDom` still splits it into rows,
             * so line numbers, highlighted lines and copy keep working: only
             * the colours are missing.
             ********************************************************/
            const plain = escapeHtml(code)
            lruSet(key, plain)
            return plain
        }
        const opts = {
            lang: resolvedLang,
            themes: { light: LIGHT_THEME, dark: DARK_THEME },
            defaultColor: false as const
        }
        let html: string
        try {
            html = highlighter.codeToHtml(code, opts)
        } catch (err) {
            /*********************************************************
             * Input shiki refuses
             *
             * @description
             * Falls back to the escaped text, so the consumer never breaks.
             ********************************************************/

            /*********************************************************
             * Dev-only warning
             *
             * @description
             * Once per lang: with an open `lang` this is the normal way to
             * learn that the supplied highlighter lacks a grammar.
             ********************************************************/
            if (import.meta.env?.DEV && !_unsupportedLangWarned.has(resolvedLang)) {
                _unsupportedLangWarned.add(resolvedLang)
                console.warn(`[origam] OrigamCode: shiki could not tokenise lang="${resolvedLang}", falling back to plaintext.`, err)
            }
            html = highlighter.codeToHtml(code, { ...opts, lang: CODE_LANG.PLAINTEXT })
        }
        lruSet(key, html)
        return html
    }

    async function prime (): Promise<void> {
        await loadHighlighter(highlighterLoader, customLangs)
    }

    function isReady (): boolean {
        return _highlighterReady
    }

    function resetCacheForTesting (): void {
        _cache.clear()
        _unsupportedLangWarned = new Set<string>()
    }

    return { highlight, prime, isReady, resetCacheForTesting }
}

/**
 * Test-only: drop the singleton so a fresh dynamic import runs next call.
 * Production code should never need this.
 */
export function resetCodeHighlighterForTesting (): void {
    _highlighterPromise = null
    _highlighterReady = false
    _highlighterUnavailable = false
    _unavailableWarned = false
    _cache.clear()
    _unsupportedLangWarned = new Set<string>()
}
