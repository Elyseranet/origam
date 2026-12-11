import { IConfigurableDocument } from './commons.interface'

export interface IStyleTagOptions extends IConfigurableDocument {
    /**
     * Media query for styles to apply
     */
    media?: string

    /**
     * Load the style immediately
     *
     * @default true
     */
    immediate?: boolean

    /**
     * Manual controls the timing of loading and unloading
     *
     * @default false
     */
    manual?: boolean

    /**
     * DOM id of the style tag
     *
     * @default auto-incremented
     */
    id?: string
}

/*********************************************************
 * ISsrStyleEntry / ISsrStyleCollector (#1092)
 *
 * @description
 * `ISsrStyleEntry` is one `useStyle()` rule resolved for the server render:
 * `id` is the DOM id of the `<style>` tag it belongs to, `css` the
 * `#element-id { … }` rule, already safe to embed in a `<style>`.
 *
 * @description
 * `ISsrStyleCollector` is the per-app registry of those rules. Rules are
 * registered as GETTERS and read at collection time, so a value a later pass
 * of the render settled on is what ships.
 ********************************************************/
export interface ISsrStyleEntry {
    id: string

    css: string
}

export interface ISsrStyleCollector {
    add (id: string, css: () => string): void

    entries (): ISsrStyleEntry[]
}

/*********************************************************
 * ISharedStyleRule / ISharedStyleSheet (#1904)
 *
 * @description
 * The single `<style>` every `useStyle()` rule of a document lives in.
 * `rules` mirrors the sheet's order, so the index `deleteRule` needs is found
 * by a plain array scan instead of walking `CSSRuleList`. `byCss` keys a rule
 * by its full text: instances that produce the same text share one rule, and
 * `count` says how many still hold it.
 ********************************************************/
export interface ISharedStyleRule {
    rule: CSSRule

    count: number
}

export interface ISharedStyleSheet {
    el: HTMLStyleElement

    rules: CSSRule[]

    byCss: Map<string, ISharedStyleRule>
}
