import type { TCalendarStrategy } from '../../types/Commons/calendar.type'

/*********************************************************
 * ICalendarProps / IDay
 *
 * @description
 * Despite the name, this surface has nothing to do with the
 * `<OrigamCalendar>` component (its own props live in
 * `interfaces/Calendar/calendar.interface.ts` as
 * `ICalendarComponentProps` — a much larger, unrelated event-calendar
 * surface). This one is the day-grid mixin consumed exclusively by
 * `useDatePickerCalendar` (`composables/Commons/date-picker-calendar.
 * composable.ts`) and `<OrigamDatePickerMonth>`
 * (`interfaces/DatePicker/date-picker-month.interface.ts`).
 *
 * @description
 * Issue #364 relocated it from `interfaces/Commons/calendar.
 * interface.ts` to this DatePicker-only home — it was never
 * transverse, it was misfiled under a name that collided with the
 * unrelated Calendar family.
 ********************************************************/
export interface ICalendarProps {
    /*****************************************************
     * allowedDates
     *
     * @description
     * Selectable dates, as a list or a predicate; other dates are disabled.
     ****************************************************/
    allowedDates?: Array<unknown> | ((date: unknown) => boolean)
    /*****************************************************
     * disabled
     *
     * @description
     * Disables every date.
     ****************************************************/
    disabled?: boolean
    /*****************************************************
     * displayValue
     *
     * @description
     * Date that decides which month and year are first shown; falls back to the
     * selected date, `min`, the first allowed date, then today.
     ****************************************************/
    displayValue?: unknown
    /*****************************************************
     * date
     *
     * @description
     * Selected date or dates (`v-model:date`).
     ****************************************************/
    date?: ReadonlyArray<unknown> | Array<unknown>
    /*****************************************************
     * month
     *
     * @description
     * Month being shown (`v-model:month`).
     ****************************************************/
    month?: number
    max?: unknown
    min?: unknown
    /*****************************************************
     * showAdjacentMonths
     *
     * @description
     * Shows the days of the previous and next months that complete the weeks.
     ****************************************************/
    showAdjacentMonths?: boolean
    /*****************************************************
     * year
     *
     * @description
     * Year being shown (`v-model:year`).
     ****************************************************/
    year?: number
    /*****************************************************
     * weekdays
     *
     * @description
     * Days of the week to display, as numbers from 0 to 6.
     ****************************************************/
    weekdays?: Array<number>
    /*****************************************************
     * weeksInMonth
     *
     * @description
     * `dynamic` shows only the weeks of the month; `static` always fills six
     * weeks.
     ****************************************************/
    weeksInMonth?: TCalendarStrategy
    /*****************************************************
     * firstDayOfWeek
     *
     * @description
     * First day of the week, as a number from 0 (Sunday) to 6.
     ****************************************************/
    firstDayOfWeek?: number
}

export interface IDay {
    date: unknown
    isoDate: string
    formatted: string
    year: number
    month: number
    isDisabled: boolean
    isWeekStart: boolean
    isWeekEnd: boolean
    isToday: boolean
    isAdjacent: boolean
    isHidden: boolean
    isStart: boolean
    isSelected: boolean
    isEnd: boolean
    isSame: boolean
    localized: string
}
