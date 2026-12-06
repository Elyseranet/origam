import { instance } from './bench'
import type { IPlaygroundInstance } from '../../../playground/src/interfaces/Scene/playground-instance.interface'

/*********************************************************
 * Btn family scenes (#1727, lot L2)
 *
 * @description
 * The Histoire Variants of `OrigamBtn` / `OrigamBtnGroup` / `OrigamBtnToggle`
 * that several migrated specs read, written once. Each scene is the instance
 * tree the Variant rendered: same props (the Variant's `init-state`,
 * `undefined` keys dropped), same text, same `data-cy` hooks, same native
 * wrappers (`html:div` with the Variant's inline `style`).
 ********************************************************/
type TProps = IPlaygroundInstance['props']

export const btn = (props: TProps, extra: Partial<IPlaygroundInstance> = {}): IPlaygroundInstance => instance('OrigamBtn', props, extra)

/** A native wrapper, as the Variants' `<div style="…" data-cy="…">`. */
export const wrapper = (id: string, style: string, children: IPlaygroundInstance[], props: TProps = {}): IPlaygroundInstance =>
    instance('html:div', { style, 'data-cy': id, ...props }, { id, children: { default: children } })

const FLEX_ROW = 'display: flex; gap: 12px; flex-wrap: wrap; align-items: center;'

/** Story `OrigamBtn` — "Design" (init: `{ color: 'white', bgColor: 'primary', text: 'Button' }`). */
export const BTN_DESIGN: IPlaygroundInstance = btn({ color: 'white', bgColor: 'primary', text: 'Button' })

/** Story `OrigamBtn` — "Functional" (init: `{ color: 'primary', loading: false }`, `text="Button"`). */
export const BTN_FUNCTIONAL: IPlaygroundInstance = btn({ color: 'primary', loading: false, text: 'Button' })

/** Story `OrigamBtn` — "State": the `bgColor` btn, the two `text` btns and the disabled matrix. */
const DISABLED_LOOKS: Array<[string, string, string?]> = [
    ['text', 'Text'], ['flat', 'Flat'], ['elevated', 'Elevated'], ['tonal', 'Tonal'], ['outlined', 'Outlined'], ['plain', 'Plain'], ['ghost', 'Ghost']
]

export const BTN_STATE: IPlaygroundInstance[] = [
    btn({ bgColor: 'primary', text: 'Button' }, { id: 'state-main' }),
    btn({ variant: 'text', text: 'Text', 'data-cy': 'btn-state-text-rest' }, { id: 'state-text-rest' }),
    btn({ variant: 'text', active: true, text: 'Text active', 'data-cy': 'btn-state-text-active' }, { id: 'state-text-active' }),
    wrapper('btn-disabled-matrix', FLEX_ROW, [
        ...DISABLED_LOOKS.map(([look, text]) => btn({ variant: look, disabled: true, text, 'data-cy': `btn-disabled-${look}` }, { id: `disabled-${look}` })),
        btn({ variant: 'flat', bgColor: 'primary', disabled: true, text: 'Primary', 'data-cy': 'btn-disabled-primary' }, { id: 'disabled-primary' })
    ])
]

/** Story `OrigamBtn` — "Prop — color & bgColor". */
export const BTN_COLORS: IPlaygroundInstance = wrapper('btn-colors', FLEX_ROW, [
    btn({ text: 'Default' }, { id: 'c-default' }),
    btn({ text: 'Color primary', color: 'primary' }, { id: 'c-color' }),
    btn({ text: 'BgColor primary', bgColor: 'primary', 'data-cy': 'btn-color-primary' }, { id: 'c-bg' }),
    btn({ text: 'BgColor success', bgColor: 'success' }, { id: 'c-success' }),
    btn({ text: 'BgColor danger', bgColor: 'danger' }, { id: 'c-danger' }),
    btn({ variant: 'flat', text: 'Flat bgColor primary', bgColor: 'primary', 'data-cy': 'btn-flat-color-primary' }, { id: 'c-flat' })
])

/** Story `OrigamBtn` — "Loading" (line / circular overrides, then the #1086 rest-vs-loading pairs). */
export const BTN_LOADING: IPlaygroundInstance[] = [
    wrapper('loading-row-1', 'display: flex; gap: 16px; flex-wrap: wrap; align-items: center;', [
        btn({ loading: { type: 'line' }, text: 'Line', 'data-cy': 'btn-loading-line' }, { id: 'l-line' }),
        btn({ loading: { type: 'line' }, text: 'Line primary', color: 'primary', 'data-cy': 'btn-loading-line-primary' }, { id: 'l-line-primary' }),
        btn({ loading: { type: 'circular' }, text: 'Circular', bgColor: 'info', 'data-cy': 'btn-loading-circular-override' }, { id: 'l-circ' }),
        btn({ loading: { type: 'circular' }, text: 'Circular success', bgColor: 'success', 'data-cy': 'btn-loading-circular-success' }, { id: 'l-circ-success' })
    ]),
    wrapper('loading-row-2', 'display: flex; gap: 16px; flex-wrap: wrap; align-items: center; margin-top: 16px;', [
        btn({ text: 'Save', prependIcon: 'mdi-content-save', 'data-cy': 'btn-rest-prepend' }, { id: 'r-prepend' }),
        btn({ loading: { type: 'circular' }, text: 'Save', prependIcon: 'mdi-content-save', 'data-cy': 'btn-loading-prepend' }, { id: 'l-prepend' }),
        btn({ icon: 'mdi-content-save', 'aria-label': 'Save', 'data-cy': 'btn-rest-icon' }, { id: 'r-icon' }),
        btn({ loading: { type: 'circular' }, icon: 'mdi-content-save', 'aria-label': 'Save', 'data-cy': 'btn-loading-icon' }, { id: 'l-icon' }),
        btn({ text: 'Save', 'data-cy': 'btn-rest-plain' }, { id: 'r-plain' }),
        btn({ loading: { type: 'circular' }, text: 'Save', 'data-cy': 'btn-loading-plain' }, { id: 'l-plain' })
    ])
]

/** Story `OrigamBtn` — "Prop — wrap" (init: wrap, block, large, a 320 px container). */
export const BTN_WRAP: IPlaygroundInstance = wrapper('btn-wrap-container', 'width: 320px; max-width: 100%;', [
    btn({ wrap: true, block: true, size: 'large', text: 'Enregistrer et continuer vers la page de confirmation de la commande', 'data-cy': 'btn-wrap' }, { id: 'wrap-btn' })
])

/** Story `OrigamBtnGroup` — "Design" (init: `density: 'default'`) / "Functional" (`color="primary"`). */
const GROUP_CHILDREN = (labels: string[]) => ({ default: labels.map((text, i) => btn({ text }, { id: `g-${i}` })) })

export const GROUP_DESIGN: IPlaygroundInstance = instance('OrigamBtnGroup', { density: 'default' }, { id: 'group', children: GROUP_CHILDREN(['One', 'Two', 'Three']) })
export const GROUP_FUNCTIONAL: IPlaygroundInstance = instance('OrigamBtnGroup', { divided: false, tag: 'div', color: 'primary' }, { id: 'group', children: GROUP_CHILDREN(['Bold', 'Italic', 'Underline']) })
export const GROUP_DEFAULT: IPlaygroundInstance = instance('OrigamBtnGroup', { density: 'default', border: false, divided: false, tag: 'div' }, { id: 'group', children: GROUP_CHILDREN(['One', 'Two', 'Three']) })

/** Story `OrigamBtnToggle` — "Design" (init: `color: 'primary'`), values 1 / 2 / 3. */
const toggleChildren = () => ({ default: [1, 2, 3].map((value, i) => btn({ value, text: ['One', 'Two', 'Three'][i] }, { id: `t-${value}` })) })

export const TOGGLE_DESIGN: IPlaygroundInstance = instance('OrigamBtnToggle', { color: 'primary' }, { id: 'toggle', children: toggleChildren() })
/** "State" (init: `bgColor: 'primary', modelValue: 1`). */
export const TOGGLE_STATE: IPlaygroundInstance = instance('OrigamBtnToggle', { bgColor: 'primary', modelValue: 1 }, { id: 'toggle', children: toggleChildren() })
/** "Default" (init: `color: 'primary'`, multiple / mandatory / disabled off). */
export const TOGGLE_DEFAULT: IPlaygroundInstance = instance('OrigamBtnToggle', { color: 'primary', multiple: false, mandatory: false, disabled: false }, { id: 'toggle', children: toggleChildren() })
