import type {
    ICalendarProps,
    IDay
} from './date-picker-calendar.interface'
import type { IColorProps } from '../Commons/color.interface'
import type { ICommonsComponentProps } from '../Commons/commons.interface'

import type { TTransitionProps } from '../../types/Transition/transition.type'
import type { TAnyString } from '../../types/Commons/commons.type'

export interface IDatePickerMonthProps extends ICommonsComponentProps, IColorProps, ICalendarProps {
    hideWeekdays?: boolean
    multiple?: boolean | number | TAnyString
    range?: boolean
    showWeek?: boolean
    /*****************************************************
     * transition
     *
     * @description
     * Transition played when moving forward between months.
     ****************************************************/
    transition?: TTransitionProps
    /*****************************************************
     * reverseTransition
     *
     * @description
     * Transition played when moving backward between months.
     ****************************************************/
    reverseTransition?: TTransitionProps
}

/*********************************************************
 * IDatePickerMonthDaySlot
 *
 * @description
 * Scope of the `days` slot: one calendar day, with the props that keep it
 * clickable and keyboard reachable.
 ********************************************************/
export interface IDatePickerMonthDaySlot {
    /*****************************************************
     * props
     *
     * @description
     * Click handler and roving `tabindex` to bind on a custom day element.
     ****************************************************/
    props: {
        onClick: (event: MouseEvent) => void
        tabindex: number
    }
    /*****************************************************
     * item
     *
     * @description
     * Day being rendered.
     ****************************************************/
    item: IDay
    /*****************************************************
     * index
     *
     * @description
     * Position of the day in the grid.
     ****************************************************/
    index: number
}

/*********************************************************
 * IDatePickerMonthSlots
 *
 * @description
 * Slots of `<OrigamDatePickerMonth>`.
 ********************************************************/
export interface IDatePickerMonthSlots {
    /*****************************************************
     * days
     *
     * @description
     * Replaces the rendering of each day cell.
     ****************************************************/
    days?: (props: IDatePickerMonthDaySlot) => any
}

/*********************************************************
 * IDatePickerMonthEmits
 *
 * @description
 * Events of `<OrigamDatePickerMonth>`: `update:date` on selection,
 * `update:month` and `update:year` when keyboard navigation changes the
 * shown month.
 *
 * @remarks
 * The emits come from `useVModel` in `useDatePickerCalendar`.
 ********************************************************/
export interface IDatePickerMonthEmits {
    /*********************************************************
     * update:date
     *
     * @description
     * The selected dates changed.
     ********************************************************/
    (e: 'update:date', value: ReadonlyArray<unknown> | Array<unknown>): void

    /*********************************************************
     * update:month
     *
     * @description
     * The displayed month changed.
     ********************************************************/
    (e: 'update:month', value: number): void

    /*********************************************************
     * update:year
     *
     * @description
     * The displayed year changed.
     ********************************************************/
    (e: 'update:year', value: number): void
}
