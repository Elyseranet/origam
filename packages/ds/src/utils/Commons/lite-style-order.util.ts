import { LITE_THEME_STYLE_SELECTOR } from '../../consts/Commons/lite-tokens.const'

/*********************************************************
 * keepThemeStylesLast
 *
 * @description
 * Keeps the theme `<style>` blocks at the end of `<head>` when
 * stylesheets are added later, so theme overrides still win. Returns
 * the observer.
 *
 * @param doc Document to observe.
 * @returns The observer, to disconnect when done.
 *
 * @remarks
 * In Nuxt `lite` a component's token block arrives with its chunk, after the
 * theme blocks; equal-specificity selectors (`[data-mode="light"]` and a
 * sub-tree `[data-theme="X"]`) then let the sheet win over the brand. Full
 * mode loads all tokens before the themes. Moving a `<style>` re-parses it,
 * no network.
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
