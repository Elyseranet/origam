import { LITE_THEME_STYLE_SELECTOR } from '../../consts/Commons/lite-tokens.const'

/*********************************************************
 * keepThemeStylesLast (#1911)
 *
 * @description
 * In Nuxt `lite` a component's token block arrives with its chunk, AFTER the runtime theme `<style>` blocks. A sheet selector and a theme selector of equal specificity (`[data-mode="light"]` vs a sub-tree brand `[data-theme="X"]`, both (0,1,0)) are then decided by source order, and the sheet wins: measured, a brand's `--origam-btn---box-shadow-elevated` was lost on a lazy route.
 * @description
 * Full mode loads every token in the entry sheet, before the themes. This observer restores that order: whenever another stylesheet joins `<head>`, the theme blocks move back to the end. Moving a `<style>` re-parses its text, no network.
 ********************************************************/
export function keepThemeStylesLast (doc: Document): MutationObserver {
    const isOtherSheet = (node: Node) => node instanceof doc.defaultView!.HTMLElement
        && !node.matches(LITE_THEME_STYLE_SELECTOR)
        && (node.tagName === 'STYLE' || (node.tagName === 'LINK' && (node as HTMLLinkElement).rel === 'stylesheet'))
    const observer = new MutationObserver((records) => {
        if (!records.some((record) => [...record.addedNodes].some(isOtherSheet))) return
        for (const style of doc.head.querySelectorAll(LITE_THEME_STYLE_SELECTOR)) doc.head.appendChild(style)
    })
    observer.observe(doc.head, {childList: true})
    return observer
}
