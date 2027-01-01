import type { IColorProps } from '../Commons/color.interface'
import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'

import type { TColor } from '../../types/Commons/color.type'

export interface IDatePickerYearsProps extends ICommonsComponentProps, IColorProps, IDimensionProps {
    min?: unknown
    max?: unknown
    year?: number
}

/** Emits fired by `<OrigamDatePickerYears>` — click on a year tile. */
export interface IDatePickerYearsEmits {
    /*********************************************************
     * update:year
     *
     * @description
     * The displayed year changed.
     ********************************************************/
    (e: 'update:year', value: number): void
}

/** One year tile's derived state (`btnProps()`'s first argument). */
export interface IDatePickerYearsItem {
    /*****************************************************
     * text
     *
     * @description
     * Label of the year.
     ****************************************************/
    text: string
    /*****************************************************
     * value
     *
     * @description
     * Year number.
     ****************************************************/
    value: number
}

/*********************************************************
 * IDatePickerYearsButtonProps
 *
 * @description
 * Props of the default year button, returned ready to bind on a custom tile.
 *
 * @remarks
 * `ref` is `unknown`, not `TTemplateRef`: Vue treats an object's `ref` key
 * as a reserved vnode binding and rewrites its type at the template
 * boundary. The field is for spreading, not for reading.
 ********************************************************/
export interface IDatePickerYearsButtonProps {
    /*****************************************************
     * ref
     *
     * @description
     * Template ref set on the selected year only, used to scroll it into view.
     ****************************************************/
    ref: unknown
    /*****************************************************
     * active
     *
     * @description
     * Whether this is the selected year.
     ****************************************************/
    active: boolean
    /*****************************************************
     * color
     *
     * @description
     * Color of the button.
     ****************************************************/
    color: TColor | undefined
    /*****************************************************
     * rounded
     *
     * @description
     * Whether the button is rounded.
     ****************************************************/
    rounded: boolean
    /*****************************************************
     * text
     *
     * @description
     * Label of the button.
     ****************************************************/
    text: string
    /*****************************************************
     * key
     *
     * @description
     * Unique render key of the tile.
     ****************************************************/
    key: string
    /*****************************************************
     * onClick
     *
     * @description
     * Selects the year.
     ****************************************************/
    onClick: () => void
}

/** Scope for the `year` slot. */
export interface IDatePickerYearsSlot {
    /*****************************************************
     * year
     *
     * @description
     * Year being rendered.
     ****************************************************/
    year: IDatePickerYearsItem
    /*****************************************************
     * index
     *
     * @description
     * Position of the year in the list.
     ****************************************************/
    index: number
    /*****************************************************
     * props
     *
     * @description
     * Button props to bind on a custom year tile.
     ****************************************************/
    props: IDatePickerYearsButtonProps
}

/*********************************************************
 * IDatePickerYearsSlots
 *
 * @description
 * Slots of `<OrigamDatePickerYears>`.
 ********************************************************/
export interface IDatePickerYearsSlots {
    /*****************************************************
     * year
     *
     * @description
     * Replaces each year tile.
     ****************************************************/
    year?: (props: IDatePickerYearsSlot) => any
}
