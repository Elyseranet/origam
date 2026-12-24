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
    transition?: TTransitionProps
    reverseTransition?: TTransitionProps
}

/** Scope for the `days` slot — one calendar cell. `props` is pre-wired
 *  (`onClick`) so a custom render can spread it onto any element and still
 *  select the day correctly. */
/*********************************************************
 * IDatePickerMonthDaySlot
 *
 * @description
 * Roving tabindex: bind it so the grid keeps a single tab stop.
 *********************************************************/
export interface IDatePickerMonthDaySlot {
    props: {
        onClick: (event: MouseEvent) => void
        tabindex: number
    }
    item: IDay
    index: number
}

export interface IDatePickerMonthSlots {
    days?: (props: IDatePickerMonthDaySlot) => any
}

/*********************************************************
 * IDatePickerMonthEmits
 *
 * @description
 * Emits fired by `<OrigamDatePickerMonth>`. `update:date` is the real
 * v-model write-back: `useDatePickerCalendar` wires `date` through
 * `useVModel`, and every click handler in this component (single /
 * multiple / range selection) assigns `model.value = …`, which
 * `useVModel`'s setter turns into `emit('update:date', …)`.
 * @description
 * `update:year` / `update:month` come from the same composable: the keyboard
 * navigation of the grid (PageUp / PageDown, arrows across a month) assigns
 * them (#2058).
 ********************************************************/
export interface IDatePickerMonthEmits {
    (e: 'update:date', value: ReadonlyArray<unknown> | Array<unknown>): void

    (e: 'update:month', value: number): void

    (e: 'update:year', value: number): void
}
