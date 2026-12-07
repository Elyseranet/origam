import { CODE_LANG, CODE_THEME } from '../../enums/Code/code.enum'
import OrigamCode from '../../components/Code/OrigamCode.vue'

import type { TAnyString } from '../Commons/commons.type'

export type TOrigamCode = InstanceType<typeof OrigamCode>

export type TCodeLang = `${CODE_LANG}`

/*********************************************************
 * TCodeLangOpen
 *
 * @description
 * Open form of `TCodeLang` accepted by the `lang` prop (#1180): the 14 bundled
 * grammars keep their autocompletion, any other string is allowed because a
 * `createOrigam({ code: { highlighter, langs } })` highlighter can serve it.
 *
 * @description
 * `TAnyString` (Commons) stops the union from collapsing to plain `string`,
 * and avoids the empty-object intersection Sonar flags (#771).
 ********************************************************/
export type TCodeLangOpen = TCodeLang | TAnyString

export type TCodeTheme = `${CODE_THEME}`

/**
 * The slice of shiki's highlighter API that `useCode()` actually calls.
 *
 * `shiki` is an OPTIONAL peer dependency, so the DS must not `import
 * type` from it — that would make shiki's own types a hard build
 * requirement for every consumer, including those who never install it.
 * Declaring the one method we use keeps the dynamic-import fallback
 * path type-safe with zero dependency on the package being present.
 *
 * `themes` and `defaultColor` are REQUIRED on purpose (#1136): `useCode()`
 * always passes both, and an optional `themes?` is not assignable to shiki's
 * `CodeOptionsMultipleThemes` (parameters are contravariant), which rejected
 * every real highlighter — `createHighlighter` and `createHighlighterCore`.
 */
export type TShikiHighlighter = {
    codeToHtml: (code: string, opts: {
        lang: string
        themes: { light: string, dark: string }
        defaultColor: false
    }) => string
}

/*********************************************************
 * TShikiModule / TShikiHighlighterLoader
 *
 * @description
 * `themes` / `langs` are MUTABLE arrays on purpose (#1826): shiki types them
 * so, and a `ReadonlyArray` parameter is not assignable to its parameter
 * (contravariance), which forced a cast on `import('shiki')`.
 *
 * @description
 * `TShikiModule` is the slice of a shiki-COMPATIBLE MODULE that `useCode()`
 * needs to build a highlighter — i.e. what `import('shiki')` (the DS's own
 * default) or an app-supplied alternative must resolve to. Deliberately
 * minimal, for the same reason `TShikiHighlighter` is: an app that wants to
 * avoid shiki's WASM-loader chunk (see `code.composable.ts`'s
 * `loadHighlighter()`) can hand `createOrigam({ code: { highlighter } })`
 * a loader resolving to `shiki/core` + a regex engine — or any other
 * module — as long as it exposes this one method. `shiki`'s own
 * `createHighlighter` satisfies this type structurally; no cast needed on
 * the consumer side.
 *
 * @description
 * `TShikiHighlighterLoader` is the function shape an app passes as
 * `createOrigam({ code: { highlighter } })` to supply that module instead
 * of the DS's default `import('shiki')`. See `code.composable.ts`'s
 * `loadHighlighter()` for how this branches the dynamic-import path, and
 * `ICodeOptions` for the option itself.
 ********************************************************/
export type TShikiModule = {
    createHighlighter: (opts: {
        themes: string[]
        langs: string[]
    }) => Promise<TShikiHighlighter>
}

export type TShikiHighlighterLoader = () => Promise<TShikiModule>
