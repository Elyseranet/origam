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
    /*********************************************************
     * id
     *
     * @description
     * DOM id of the `<style>` tag the rule belongs to.
     ********************************************************/
    id: string

    /*********************************************************
     * css
     *
     * @description
     * The CSS rule, already safe to embed in a `<style>` tag.
     ********************************************************/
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
    /*********************************************************
     * add
     *
     * @description
     * Records the CSS of a style id during server rendering.
     ********************************************************/
    add (id: string, css: () => string): void

    /*********************************************************
     * entries
     *
     * @description
     * Returns the styles recorded during server rendering.
     ********************************************************/
    entries (): ISsrStyleEntry[]
}

/*********************************************************
 * ISharedStyleRule
 *
 * @description
 * A CSS rule of the shared `<style>` element, with the number of instances using it.
 ********************************************************/
export interface ISharedStyleRule {
    /*********************************************************
     * rule
     *
     * @description
     * The rule inserted in the stylesheet.
     ********************************************************/
    rule: CSSRule

    /*********************************************************
     * count
     *
     * @description
     * Number of instances that still use the rule.
     ********************************************************/
    count: number
}

/*********************************************************
 * ISharedStyleSheet
 *
 * @description
 * The single `<style>` element that holds every `useStyle` rule of the document.
 ********************************************************/
export interface ISharedStyleSheet {
    /*********************************************************
     * el
     *
     * @description
     * The `<style>` element.
     ********************************************************/
    el: HTMLStyleElement

    /*********************************************************
     * rules
     *
     * @description
     * Inserted rules, in the order of the stylesheet.
     ********************************************************/
    rules: CSSRule[]

    /*********************************************************
     * byCss
     *
     * @description
     * Rules indexed by their CSS text, so identical rules are shared.
     ********************************************************/
    byCss: Map<string, ISharedStyleRule>
}
