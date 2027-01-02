import { PropType } from 'vue'
import type { TEventProp } from '../../types/Commons/commons.type'
import type { TComponentModule } from '../../types/Commons/component-module.type'

export const IN_BROWSER = typeof window !== 'undefined' && typeof document !== 'undefined'

export const DEFAULT_DOCUMENT = /* #__PURE__ */ IN_BROWSER ? window.document : undefined

export const EVENT_PROP = <T extends Array<any> = Array<any>> () => [Function as PropType<(e: Event, ...args: T) => void>, Array] as PropType<TEventProp<T>>

export const HISTORY = 20
export const HORIZON = 100

export const SUPPORTS_INTERSECTION = IN_BROWSER && 'IntersectionObserver' in window

export const ON_REGEX = /^on[^a-z]/

export const SUPPORTS_TOUCH = IN_BROWSER && ('ontouchstart' in window || window.navigator.maxTouchPoints > 0)

export const SUPPORTS_EYE_DROPPER = IN_BROWSER && 'EyeDropper' in window

/*********************************************************
 * REDUCED_MOTION_QUERY
 *
 * @description
 * The media query every composable that gates motion behind the
 * OS-level accessibility setting must pass to `window.matchMedia`.
 * Kept here rather than re-typed per composable — a typo in the query
 * string does not throw, it just returns `matches: false` forever, so
 * the failure mode is motion that silently ignores the user's setting.
 ********************************************************/
export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

/*********************************************************
 * REDUCED_MOTION_ANIMATION_DURATION
 *
 * @description
 * Animation duration, in milliseconds, used when the user prefers
 * reduced motion. Not `0`, so that end-of-animation callbacks still
 * fire.
 *
 * @remarks
 * The `el.animate()` twin of the `0.01ms` duration of the reduced-motion
 * SCSS blocks. Skipping `el.animate()` instead would leave code awaiting
 * `.finished` (Vue transition `done()`) hanging.
 ********************************************************/
export const REDUCED_MOTION_ANIMATION_DURATION = 0.01

/*********************************************************
 * NAME_ATTR_TAGS
 *
 * @description
 * HTML elements that accept a `name` attribute; components with a
 * configurable `tag` only set `name` on these.
 *
 * @remarks
 * On other elements the browser ignores `name` and the page fails W3C
 * validation.
 ********************************************************/
export const NAME_ATTR_TAGS: ReadonlySet<string> = new Set([
    'button',
    'fieldset',
    'form',
    'input',
    'output',
    'select',
    'textarea'
])

/*********************************************************
 * INTERNAL_COMPONENTS
 *
 * @description
 * Components that are internal building blocks and not part of the
 * public catalog.
 *
 * @remarks
 * Never exported, documented or shown in the playground. Every tool that
 * lists components reads this; `scripts/guards/lib/components.mjs` parses
 * the array literal as text, so keep it a plain array of string literals.
 ********************************************************/
export const INTERNAL_COMPONENTS = [
    /*********************************************************
     * 'OrigamListItemWrapper'
     *
     * @description
     * OrigamListItemWrapper is an internal building block, left out of the public component catalog.
     ********************************************************/
    'OrigamListItemWrapper',
    /*********************************************************
     * 'OrigamListGroupActivator'
     *
     * @description
     * OrigamListGroupActivator is an internal building block, left out of the public component catalog.
     ********************************************************/
    'OrigamListGroupActivator',
    /*********************************************************
     * 'OrigamVirtualScrollItem'
     *
     * @description
     * OrigamVirtualScrollItem is an internal building block, left out of the public component catalog.
     ********************************************************/
    'OrigamVirtualScrollItem',
    /*********************************************************
     * 'OrigamDataTableGroupHeaderRow'
     *
     * @description
     * OrigamDataTableGroupHeaderRow is an internal building block, left out of the public component
     * catalog.
     ********************************************************/
    'OrigamDataTableGroupHeaderRow',
    /*********************************************************
     * 'OrigamDataTableHeadersCellMobile'
     *
     * @description
     * OrigamDataTableHeadersCellMobile is an internal building block, left out of the public component
     * catalog.
     ********************************************************/
    'OrigamDataTableHeadersCellMobile',
    /*********************************************************
     * 'OrigamListChildren'
     *
     * @description
     * OrigamListChildren is an internal building block, left out of the public component catalog.
     ********************************************************/
    'OrigamListChildren',
    /*********************************************************
     * 'OrigamRadioGroupSegmented'
     *
     * @description
     * OrigamRadioGroupSegmented is an internal building block, left out of the public component catalog.
     ********************************************************/
    'OrigamRadioGroupSegmented'
] as const

/*********************************************************
 * BASE_COMPONENTS
 *
 * @description
 * Foundation components of each module, on which its other
 * components are built.
 *
 * @remarks
 * Classification only (ADR-006 taxonomy): each brick belongs to its target
 * module, not to a global commons. `TU/origam/base-components-1716.spec.ts`
 * re-derives the list and fails if it drifts.
 ********************************************************/
export const BASE_COMPONENTS: Record<TComponentModule, readonly string[]> = {
    /*********************************************************
     * core
     *
     * @description
     * Foundation components of the core module: none.
     ********************************************************/
    core: [],
    /*********************************************************
     * nav
     *
     * @description
     * Foundation components of the navigation module: none.
     ********************************************************/
    nav: [],
    /*********************************************************
     * overlay
     *
     * @description
     * Foundation component of the overlay module: Overlay.
     ********************************************************/
    overlay: ['Overlay'],
    /*********************************************************
     * feedback
     *
     * @description
     * Foundation components of the feedback module: none.
     ********************************************************/
    feedback: [],
    /*********************************************************
     * form
     *
     * @description
     * Foundation components of the form module, such as Input and Field.
     ********************************************************/
    form: ['Input', 'Field', 'Picker', 'SelectionControl', 'Label', 'Messages', 'Counter'],
    /*********************************************************
     * data
     *
     * @description
     * Foundation components of the data module: none.
     ********************************************************/
    data: [],
    /*********************************************************
     * media
     *
     * @description
     * Foundation components of the media module: none.
     ********************************************************/
    media: [],
    /*********************************************************
     * chart
     *
     * @description
     * Foundation components of the chart module: none.
     ********************************************************/
    chart: []
}
