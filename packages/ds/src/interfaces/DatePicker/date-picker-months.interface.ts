import type { IColorProps } from '../Commons/color.interface'
import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'

import type { TColor } from '../../types/Commons/color.type'

export interface IDatePickerMonthsProps extends ICommonsComponentProps, IColorProps, IDimensionProps {
    min?: unknown
    max?: unknown
    month?: number
    year?: number
}

/** Emits fired by `<OrigamDatePickerMonths>` — click on a month tile. */
export interface IDatePickerMonthsEmits {
    /*********************************************************
     * update:month
     *
     * @description
     * The displayed month changed.
     ********************************************************/
    (e: 'update:month', value: number): void
}

/** One month tile's derived state (`btnProps()`'s first argument). */
export interface IDatePickerMonthsItem {
    /*****************************************************
     * isDisabled
     *
     * @description
     * Whether the month cannot be selected.
     ****************************************************/
    isDisabled: boolean
    /*****************************************************
     * text
     *
     * @description
     * Label of the month.
     ****************************************************/
    text: string
    /*****************************************************
     * value
     *
     * @description
     * Month number.
     ****************************************************/
    value: number
}

/** Pre-wired `<origam-btn>` props (`btnProps()`'s return value) — spread
 *  them onto a custom render to keep the active/disabled/click wiring. */
export interface IDatePickerMonthsButtonProps {
    /*****************************************************
     * active
     *
     * @description
     * Whether this is the selected month.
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
     * disabled
     *
     * @description
     * Whether the button is disabled.
     ****************************************************/
    disabled: boolean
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
     * Selects the month.
     ****************************************************/
    onClick: () => void
}

/** Scope for the `month` slot. */
export interface IDatePickerMonthsSlot {
    /*****************************************************
     * month
     *
     * @description
     * Month being rendered.
     ****************************************************/
    month: IDatePickerMonthsItem
    /*****************************************************
     * index
     *
     * @description
     * Position of the month in the list.
     ****************************************************/
    index: number
    /*****************************************************
     * props
     *
     * @description
     * Button props to bind on a custom month tile.
     ****************************************************/
    props: IDatePickerMonthsButtonProps
}

/*********************************************************
 * IDatePickerMonthsSlots
 *
 * @description
 * Slots of `<OrigamDatePickerMonths>`.
 ********************************************************/
export interface IDatePickerMonthsSlots {
    /*****************************************************
     * month
     *
     * @description
     * Replaces each month tile.
     ****************************************************/
    month?: (props: IDatePickerMonthsSlot) => any
}
