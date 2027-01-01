import type { Component, VNode } from 'vue'

import type { IBorderProps } from '../Commons/border.interface'
import type {
    ICommonsComponentEmits,
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'

import type { TCodeLangOpen } from '../../types/Code/code.type'

/*********************************************************
 * ICodeGroupItem
 *
 * @description
 * One tab of an `<OrigamCodeGroup>` in its `items` form: the label shown on
 * the tab and the code shown in its panel.
 ********************************************************/
export interface ICodeGroupItem {
    /*********************************************************
     * label
     *
     * @description
     * Text shown on the tab.
     ********************************************************/
    label: string
    /*********************************************************
     * code
     *
     * @description
     * Source code shown in the panel.
     ********************************************************/
    code: string
    /*********************************************************
     * lang
     *
     * @description
     * Language used to highlight the code.
     ********************************************************/
    lang?: TCodeLangOpen
    /*********************************************************
     * filename
     *
     * @description
     * File name shown with the code block.
     ********************************************************/
    filename?: string
    /*********************************************************
     * value
     *
     * @description
     * Identifier of the tab, used by `modelValue`. Defaults to the label.
     ********************************************************/
    value?: string
}

/*********************************************************
 * ICodeGroupResolvedItem
 *
 * @description
 * An `ICodeGroupItem` once the group has settled its `value` and, in the
 * slot form, kept the child `<OrigamCode>` vnode to render in the panel.
 ********************************************************/
export interface ICodeGroupResolvedItem extends Required<Pick<ICodeGroupItem, 'label' | 'code' | 'value'>>, Pick<ICodeGroupItem, 'lang' | 'filename'> {
    /*********************************************************
     * vnode
     *
     * @description
     * The child `<OrigamCode>` vnode, when the tab comes from the default slot.
     ********************************************************/
    vnode?: VNode
}

/*********************************************************
 * ICodeGroupRenderedItem
 *
 * @description
 * A resolved item whose `vnode` is the `<OrigamCode>` to render in the panel,
 * already flattened, header-less and named. Built by `resolveCodeGroupItems`.
 ********************************************************/
export interface ICodeGroupRenderedItem extends Omit<ICodeGroupResolvedItem, 'vnode'> {
    /*********************************************************
     * vnode
     *
     * @description
     * The `<OrigamCode>` rendered in the panel.
     ********************************************************/
    vnode: VNode
}

/*********************************************************
 * ICodeGroupResolveOptions
 *
 * @description
 * What `resolveCodeGroupItems` needs from the group: its `label` and `t` to name each
 * code scroller, `lineNumbers` and `wrap` to forward to every block, and the
 * `OrigamCode` component itself.
 *
 * @remarks
 * `codeComponent` is passed in so that `utils/` never imports an
 * SFC.
 ********************************************************/
export interface ICodeGroupResolveOptions {
    /*********************************************************
     * label
     *
     * @description
     * Accessible name of the group, included in the name of each code scroller.
     ********************************************************/
    label?: string
    /*********************************************************
     * lineNumbers
     *
     * @description
     * Shows line numbers on every block.
     ********************************************************/
    lineNumbers: boolean
    /*********************************************************
     * wrap
     *
     * @description
     * Wraps long lines on every block.
     ********************************************************/
    wrap: boolean
    /*********************************************************
     * codeComponent
     *
     * @description
     * Component used to render the tabs given through `items`.
     ********************************************************/
    codeComponent: Component
    /*********************************************************
     * t
     *
     * @description
     * Translation function used to build the scroller names.
     ********************************************************/
    t: (key: string, ...params: unknown[]) => string
}

/*********************************************************
 * ICodeGroupProps
 *
 * @description
 * Props for `<OrigamCodeGroup>` — tabbed code blocks (npm / pnpm / yarn)
 * drawn as ONE surface with one shared copy button. Fed either by `items`
 * or by `<origam-code>` children in the default slot (the tab label comes
 * from the child's `label`, else its `filename`).
 * @description
 * `modelValue` is the `value` of the active tab (default: the first tab).
 * `label` is the accessible name of the tab list (default: a localised
 * generic name). `copyable`, `lineNumbers` and `wrap` apply to the whole
 * group. `items` is ignored when the default slot holds code blocks.
 ********************************************************/
export interface ICodeGroupProps extends ICommonsComponentProps, ITagProps, IBorderProps, IRoundedProps, IElevationProps, IMarginProps, IDimensionProps {
    /*********************************************************
     * items
     *
     * @description
     * Tabs to show, when no `<origam-code>` children are placed in the default slot.
     ********************************************************/
    items?: ICodeGroupItem[]
    /*********************************************************
     * modelValue
     *
     * @description
     * `value` of the active tab. Defaults to the first tab.
     ********************************************************/
    modelValue?: string
    /*********************************************************
     * label
     *
     * @description
     * Accessible name of the tab list. Defaults to a localised generic name.
     ********************************************************/
    label?: string
    /*********************************************************
     * copyable
     *
     * @description
     * Shows the shared button that copies the code of the active tab. Default `true`.
     ********************************************************/
    copyable?: boolean
    /*********************************************************
     * lineNumbers
     *
     * @description
     * Shows line numbers on every block of the group.
     ********************************************************/
    lineNumbers?: boolean
    /*********************************************************
     * wrap
     *
     * @description
     * Wraps long lines on every block of the group.
     ********************************************************/
    wrap?: boolean
}

/*********************************************************
 * ICodeGroupEmits
 *
 * @description
 * `update:modelValue` carries the new active tab `value`; `copy` carries the
 * code of the tab that was copied.
 ********************************************************/
export interface ICodeGroupEmits extends ICommonsComponentEmits {
    /*********************************************************
     * update:modelValue
     *
     * @description
     * The bound value changed.
     ********************************************************/
    (e: 'update:modelValue', value: string): void
    /*********************************************************
     * copy
     *
     * @description
     * The code was copied to the clipboard; carries the copied text.
     ********************************************************/
    (e: 'copy', code: string): void
}

/*********************************************************
 * ICodeGroupSlots
 *
 * @description
 * `default` takes the `<origam-code>` children, one per tab, when `items` is
 * not used. `copy` replaces the shared copy button.
 ********************************************************/
export interface ICodeGroupSlots {
    /*********************************************************
     * default
     *
     * @description
     * `<origam-code>` children, one per tab, used instead of `items`.
     ********************************************************/
    default?: () => any
    /*********************************************************
     * copy
     *
     * @description
     * Replaces the shared copy button. Receives the `copy` function and the `copied`
     * state.
     ********************************************************/
    copy?: (data: { copy: () => Promise<void>, copied: boolean }) => any
}
