import { CODE_LANG, CODE_THEME } from '../../enums/Code/code.enum'
import OrigamCode from '../../components/Code/OrigamCode.vue'

import type { TAnyString } from '../Commons/commons.type'

/*********************************************************
 * TOrigamCode
 *
 * @description
 * Instance type of `<OrigamCode>`, for typing a template ref.
 ********************************************************/
export type TOrigamCode = InstanceType<typeof OrigamCode>

export type TCodeLang = `${CODE_LANG}`

/*********************************************************
 * TCodeLangOpen
 *
 * @description
 * Value of the `lang` prop of `<OrigamCode>`: one of the 14 bundled grammars,
 * or any other name served by your own highlighter.
 *
 * @remarks
 * `TAnyString` stops the union collapsing to plain `string` and
 * avoids the empty-object intersection Sonar flags.
 ********************************************************/
export type TCodeLangOpen = TCodeLang |
    /*********************************************************
     * TAnyString
     *
     * @description
     * Any other language name.
     ********************************************************/
    TAnyString

/*********************************************************
 * TCodeTheme
 *
 * @description
 * Highlight theme of `<OrigamCode>`: `auto`, `light` or `dark`.
 ********************************************************/
export type TCodeTheme = `${CODE_THEME}`

/*********************************************************
 * TShikiHighlighter
 *
 * @description
 * The part of a shiki highlighter the DS calls: `codeToHtml`. shiki is an
 * optional peer dependency, so its own types are not imported.
 *
 * Declared by hand, not with `import type`: `shiki` is an optional
 * peer dependency, and its types must not become a build requirement
 * of consumers who never install it.
 *
 * @remarks
 * `themes` and `defaultColor` stay required: parameters are contravariant, so
 * optional ones would reject every real shiki highlighter.
 ********************************************************/
export type TShikiHighlighter = {
    codeToHtml: (code: string, opts: {
        lang: string
        themes: { light: string, dark: string }
        defaultColor: false
    }) => string
}

/*********************************************************
 * TShikiModule
 *
 * @description
 * The part of a shiki-compatible module the DS needs to build a highlighter:
 * `createHighlighter`. `import('shiki')` satisfies it.
 *
 * Deliberately minimal, so an app avoiding shiki's WASM loader chunk
 * can pass `createOrigam({ code: { highlighter } })` a loader for
 * `shiki/core` with its own engine; no cast needed.
 *
 * @remarks
 * `themes` and `langs` stay mutable arrays: shiki types them so, and a
 * `ReadonlyArray` would force a cast on `import('shiki')`.
 ********************************************************/
export type TShikiModule = {
    createHighlighter: (opts: {
        themes: string[]
        langs: string[]
    }) => Promise<TShikiHighlighter>
}

/*********************************************************
 * TShikiHighlighterLoader
 *
 * @description
 * Function passed as `createOrigam({ code: { highlighter } })` to load your
 * own highlighter module instead of `import('shiki')`.
 *
 * @remarks
 * See `loadHighlighter()` in `code.composable.ts` and
 * `ICodeOptions`.
 ********************************************************/
export type TShikiHighlighterLoader = () => Promise<TShikiModule>
