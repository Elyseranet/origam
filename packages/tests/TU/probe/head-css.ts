import { SHARED_STYLE_TAG_ID } from '../../../ds/src/consts/Commons/ssr-style.const'
import { sharedStyleRuleTexts } from '../../../ds/src/utils/Commons/shared-style-sheet.util'

/*********************************************************
 * headCssTexts (#1904)
 *
 * @description
 * The CSS text of every `<style>` in `<head>`, for specs that look up the
 * rule `useStyle()` wrote for an element. Since #1904 those rules live in ONE
 * shared `<style>` written through the CSSOM, whose `textContent` stays empty:
 * that tag contributes one entry PER RULE, as `useStyle()` wrote it (not the
 * CSSOM's re-serialisation), every other tag its `textContent`.
 ********************************************************/
export function headCssTexts (): string[] {
    return Array.from(document.head.querySelectorAll('style')).flatMap((el) =>
        el.id === SHARED_STYLE_TAG_ID ? sharedStyleRuleTexts(document) : [el.textContent ?? ''])
}
