import type { ExtractPropTypes, StyleValue } from 'vue'
import type * as Components from "../../components"
import type * as Directives from "../../directives"
import type { IDateOptions } from './date.interface'
import type { IDisplayOptions } from './display.interface'
import type { IGoToOptions } from './goTo.interface'
import type {
    ILocaleOptions,
    IRtlOptions
} from './locale.interface'
import type { IOrigamTheme } from './theme.interface'
import type { ICodeOptions } from '../Code/code.interface'

import { TIconOptions } from '../../types/Icon/icon.type'
import { TOrigamPluginOptionsImport } from '../../types/Commons/commons.type'
import { TSSROptions } from '../../types/Commons/display.type'

/**
 * Runtime text-contrast guard config (consumed by the `v-contrast` directive).
 * `enabled` toggles the whole feature; `threshold` is the minimum acceptable
 * WCAG contrast ratio (default 4.5:1 — AA for normal text).
 */
/*********************************************************
 * IContrastScheduled
 *
 * @description
 * What `v-contrast` has queued for one element: the fallback timer (browsers
 * without `getAnimations`, derived from the declared transition) and a flag
 * that cancels a measure already queued or waiting on a transition. Stored on
 * the element as `_contrastTimers`.
 ********************************************************/
export interface IContrastScheduled {
    /*********************************************************
     * timeout
     *
     * @description
     * Identifier of the pending timer.
     ********************************************************/
    timeout?: number

    /*********************************************************
     * cancelled
     *
     * @description
     * Set when the scheduled work must no longer run.
     ********************************************************/
    cancelled?: boolean
}

/*********************************************************
 * IContrastBatch
 *
 * @description
 * What ONE animation-frame flush of `v-contrast` shares between its elements
 * (#1638): the computed-style handle of each node, and the painted background
 * already resolved for each node (`false` = abstain, `null` = nothing painted).
 * Dropped at the end of the flush, so it never outlives the frame it measured.
 * `writes` are the DOM writes of the flush, applied once every element has been
 * measured; `transitions` is the colour transitions running per target, built on
 * first use.
 ********************************************************/
export interface IContrastBatch {
    /*********************************************************
     * styles
     *
     * @description
     * Computed style of each element already read.
     ********************************************************/
    styles: Map<Element, CSSStyleDeclaration>

    /*********************************************************
     * backgrounds
     *
     * @description
     * Painted background already resolved for each element.
     ********************************************************/
    backgrounds: Map<Element, { r: number, g: number, b: number, a: number } | null | false>

    /*********************************************************
     * writes
     *
     * @description
     * DOM writes to apply once every element has been measured.
     ********************************************************/
    writes: Array<() => void>

    /*********************************************************
     * transitions
     *
     * @description
     * Color transitions running on each target.
     ********************************************************/
    transitions?: Map<Element, Animation[]>
}

export interface IContrastOptions {
    enabled?: boolean
    threshold?: number
}

export interface IOrigamOptions {
    aliases?: any
    blueprint?: IBlueprint
    components?: any
    directives?: any
    icons?: TIconOptions
    display?: IDisplayOptions
    ssr?: TSSROptions
    goTo?: IGoToOptions
    date?: IDateOptions
    locale?: ILocaleOptions & IRtlOptions
    /**
     * Runtime text-contrast guard. `true` (default) enables the WCAG check
     * that auto-corrects illegible text colours and warns; `false` disables
     * it. Pass an object to tune the threshold.
     */
    contrast?: boolean | IContrastOptions
    /**
     * Optional runtime theme. When supplied, `createOrigam` resolves it to a
     * block of `--origam-*` CSS variables and injects it into `<head>` at
     * install time (browser only — SSR-safe no-op on the server). Accepts a
     * pre-resolved var map and/or a DTCG-shaped token tree; see `IOrigamTheme`.
     */
    theme?: IOrigamTheme

    /**
     * Optional list of runtime themes installed together (the consumer install
     * path — see ADR-003). Each object is injected as its own name×mode scoped
     * `--origam-*` block via the same machinery as `theme`. The distinct brand
     * names are exposed through `useInstalledThemes()` so a switcher can derive
     * its list from the install rather than a hard-coded const.
     *
     * `theme` (singular) and `themes` (plural) may both be supplied; all are
     * injected. SSR-safe (injection is a no-op without `document`).
     */
    themes?: IOrigamTheme[]

    /*********************************************************
     * code
     *
     * @description
     * Options of the code components.
     ********************************************************/
    code?: ICodeOptions
}

export interface IOrigamPluginOptions {
    autoImport?: TOrigamPluginOptionsImport
}

export interface IOrigamPluginOptionsObject {
    ignore?: (keyof typeof Components | keyof typeof Directives)[]
}

export interface IBlueprint extends Omit<IOrigamOptions, 'blueprint'> {
}

export interface ICommonsComponentProps {
    /*********************************************************
     * id
     *
     * @description
     * `id` attribute of the component.
     ********************************************************/
    id?: string,
    /*********************************************************
     * class
     *
     * @description
     * CSS classes added to the root element.
     ********************************************************/
    class?: string | Array<string> | object,
    /*********************************************************
     * style
     *
     * @description
     * Inline styles added to the root element.
     ********************************************************/
    style?: string | Array<string> | object | StyleValue
}

/** Default v-model emit shape shared by every input-style component. */
export interface ICommonsComponentEmits {
    /*********************************************************
     * update:modelValue
     *
     * @description
     * The bound value changed.
     ********************************************************/
    (e: 'update:modelValue', value: any): void
}

/** Generic `click` emit — bubbles the native MouseEvent. */
export interface IClickEmits {
    /*********************************************************
     * click
     *
     * @description
     * The element was clicked.
     ********************************************************/
    (e: 'click', domEvent: MouseEvent): void
}

/** `click:close` emit — surface for dismissable surfaces (Alert, Snackbar, …). */
export interface IClickCloseEmits {
    /*********************************************************
     * click:close
     *
     * @description
     * The close button was clicked.
     ********************************************************/
    (e: 'click:close', domEvent: MouseEvent): void
}

/** `click:label` emit — fires when the user clicks the associated <label>
 *  rather than the input chrome itself. Used by selection controls. */
export interface IClickLabelEmits {
    /*********************************************************
     * click:label
     *
     * @description
     * The label was clicked.
     ********************************************************/
    (e: 'click:label', domEvent: MouseEvent): void
}

/** `update:indeterminate` emit — companion to `update:modelValue` for
 *  three-state controls (Switch, Checkbox, …). */
export interface IIndeterminateEmits {
    /*********************************************************
     * update:indeterminate
     *
     * @description
     * The indeterminate state changed.
     ********************************************************/
    (e: 'update:indeterminate', value: boolean): void
}

/** Default slot signature shared by container components. */
export interface ICommonsComponentSlots {
    default?: () => any
}

export interface ITagProps {
    /*********************************************************
     * tag
     *
     * @description
     * HTML element or component rendered as the root.
     ********************************************************/
    tag?: string
}

export interface ISample {
    t: number
    d: number
}

export interface IIntersectionObserverInit {
    root?: Element | Document | null;
    rootMargin?: string;
    threshold?: number | Array<number>;
}

export interface IFilterPropsOptions<PropsOptions extends {
    [key: string]: any
}, Props = ExtractPropTypes<PropsOptions>> {
    props: PropsOptions

    /*********************************************************
     * filterProps
     *
     * @description
     * Keeps, from an object of props, those declared in `props`, without the excluded ones.
     ********************************************************/
    filterProps<
        T extends Partial<Props>,
        U extends Extract<keyof T, string>
    > (properties: T, excludes?: string[]): Partial<Pick<T, U>>
}

export interface IConfigurableDocument {
    document?: Document
}

/**
 * The extra surface Nuxt puts on a Vue `App` instance.
 *
 * Nuxt attaches `$nuxt` to the app at runtime, but the type augmentation
 * that declares it ships with Nuxt's own types. The library must not depend
 * on them: it is framework-agnostic and type-checks standalone, so
 * `app.$nuxt` resolves to `Property '$nuxt' does not exist on type
 * 'App<any>'` in CI even though the property really is there under Nuxt.
 *
 * Intersecting `App` with this interface keeps the runtime guard honest —
 * `$nuxt` stays optional, so the `else` branch remains reachable and
 * type-checked — without pulling `@nuxt/schema` into the type graph.
 */
export interface INuxtAwareApp {
    /*********************************************************
     * $nuxt
     *
     * @description
     * Nuxt instance, present when the application runs under Nuxt.
     ********************************************************/
    $nuxt?: {
        hook: (name: string, callback: () => void) => void
    }
}
