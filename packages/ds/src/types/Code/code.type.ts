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
 ********************************************************/
export type TCodeLangOpen = TCodeLang | TAnyString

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
 ********************************************************/
export type TShikiHighlighterLoader = () => Promise<TShikiModule>
