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
 * ISsrStyleEntry
 *
 * @description
 * One style rule produced by `useStyle` during server rendering.
 ********************************************************/
export interface ISsrStyleEntry {
    /** DOM id of the `<style>` tag the rule belongs to. */
    id: string

    /** The CSS rule, already safe to embed in a `<style>` tag. */
    css: string
}

/*********************************************************
 * ISsrStyleCollector
 *
 * @description
 * Per-app registry of the style rules of a server render. Rules are read when
 * collected, so the values of the last render pass are the ones shipped.
 ********************************************************/
export interface ISsrStyleCollector {
    /** Records the CSS of a style id during server rendering. */
    add (id: string, css: () => string): void

    /** Returns the styles recorded during server rendering. */
    entries (): ISsrStyleEntry[]
}

/*********************************************************
 * ISharedStyleRule
 *
 * @description
 * A CSS rule of the shared `<style>` element, with the number of instances using it.
 ********************************************************/
export interface ISharedStyleRule {
    /** The rule inserted in the stylesheet. */
    rule: CSSRule

    /** Number of instances that still use the rule. */
    count: number
}

/*********************************************************
 * ISharedStyleSheet
 *
 * @description
 * The single `<style>` element that holds every `useStyle` rule of the document.
 ********************************************************/
export interface ISharedStyleSheet {
    /** The `<style>` element. */
    el: HTMLStyleElement

    /** Inserted rules, in the order of the stylesheet. */
    rules: CSSRule[]

    /** Rules indexed by their CSS text, so identical rules are shared. */
    byCss: Map<string, ISharedStyleRule>
}
