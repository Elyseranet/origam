/*********************************************************
 * #1136 — type-level test, checked by `npm run type-check -w origam`.
 *
 * @description
 * Convention: a `*.type-test.ts` serves the DS vue-tsc check only and is
 * excluded from the build (`build.config.ts`). Never run: it
 * only has to COMPILE. Both real shiki highlighters must satisfy
 * `TShikiHighlighter`; the `@ts-expect-error` is the negative control that
 * proves the type still rejects something.
 ********************************************************/
import { createHighlighter } from 'shiki'
import { createHighlighterCore } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'

import type { TShikiHighlighter, TShikiHighlighterLoader } from '../Commons/code.type'

export async function fullBundle (): Promise<TShikiHighlighter> {
    return await createHighlighter({ themes: ['github-light'], langs: ['ts'] })
}

export async function fineGrainedCore (): Promise<TShikiHighlighter> {
    return await createHighlighterCore({
        themes: [import('shiki/themes/github-light.mjs')],
        langs: [import('shiki/langs/typescript.mjs')],
        engine: createJavaScriptRegexEngine()
    })
}

/*********************************************************
 * #1826 — the real `import('shiki')` is a valid loader, no cast.
 ********************************************************/
export const loader: TShikiHighlighterLoader = () => import('shiki')

// @ts-expect-error — an object without `codeToHtml` is not a highlighter.
export const rejected: TShikiHighlighter = {}
