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
 ********************************************************/
export const REDUCED_MOTION_ANIMATION_DURATION = 0.01

/*********************************************************
 * NAME_ATTR_TAGS
 *
 * @description
 * HTML elements that accept a `name` attribute; components with a
 * configurable `tag` only set `name` on these.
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
 ********************************************************/
export const INTERNAL_COMPONENTS = [
    'OrigamListItemWrapper',
    'OrigamListGroupActivator',
    'OrigamVirtualScrollItem',
    'OrigamDataTableGroupHeaderRow',
    'OrigamDataTableHeadersCellMobile',
    'OrigamListChildren',
    'OrigamRadioGroupSegmented'
] as const

/*********************************************************
 * BASE_COMPONENTS
 *
 * @description
 * Foundation components of each module, on which its other
 * components are built.
 ********************************************************/
export const BASE_COMPONENTS: Record<TComponentModule, readonly string[]> = {
    core: [],
    nav: [],
    overlay: ['Overlay'],
    feedback: [],
    form: ['Input', 'Field', 'Picker', 'SelectionControl', 'Label', 'Messages', 'Counter'],
    data: [],
    media: [],
    chart: []
}
