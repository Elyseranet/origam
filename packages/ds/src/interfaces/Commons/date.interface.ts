import type { TInternalAdapter } from '../../types/Commons/date.type'

export interface IDateInstance extends TInternalAdapter {
    locale?: any
}

export interface IDateOptions {
    adapter: (new (options: { locale: any, formats?: any }) => IDateInstance) | IDateInstance
    formats?: Record<string, any>
    locale: Record<string, any>
}

export interface IDateAdapter<T = unknown> {
    /*********************************************************
     * date
     *
     * @description
     * Creates a date from a value; without one, now.
     ********************************************************/
    date (value?: any): T | null

    /*********************************************************
     * format
     *
     * @description
     * Formats a date with a named or custom pattern.
     ********************************************************/
    format (date: T, formatString: string): string

    /*********************************************************
     * toJsDate
     *
     * @description
     * Converts an adapter date to a native `Date`.
     ********************************************************/
    toJsDate (value: T): Date

    /*********************************************************
     * parseISO
     *
     * @description
     * Reads an ISO 8601 date string.
     ********************************************************/
    parseISO (date: string): T

    /*********************************************************
     * toISO
     *
     * @description
     * Writes a date as an ISO 8601 string.
     ********************************************************/
    toISO (date: T): string

    /*********************************************************
     * startOfDay
     *
     * @description
     * First instant of the day of the date.
     ********************************************************/
    startOfDay (date: T): T

    /*********************************************************
     * endOfDay
     *
     * @description
     * Last instant of the day of the date.
     ********************************************************/
    endOfDay (date: T): T

    /*********************************************************
     * startOfWeek
     *
     * @description
     * First day of the week of the date.
     ********************************************************/
    startOfWeek (date: T, firstDayOfWeek?: number | string): T

    /*********************************************************
     * endOfWeek
     *
     * @description
     * Last day of the week of the date.
     ********************************************************/
    endOfWeek (date: T): T

    /*********************************************************
     * startOfMonth
     *
     * @description
     * First day of the month of the date.
     ********************************************************/
    startOfMonth (date: T): T

    /*********************************************************
     * endOfMonth
     *
     * @description
     * Last day of the month of the date.
     ********************************************************/
    endOfMonth (date: T): T

    /*********************************************************
     * startOfYear
     *
     * @description
     * First day of the year of the date.
     ********************************************************/
    startOfYear (date: T): T

    /*********************************************************
     * endOfYear
     *
     * @description
     * Last day of the year of the date.
     ********************************************************/
    endOfYear (date: T): T

    /*********************************************************
     * isAfter
     *
     * @description
     * Whether the first date is after the second.
     ********************************************************/
    isAfter (date: T, comparing: T): boolean

    /*********************************************************
     * isAfterDay
     *
     * @description
     * Whether the first date is on a later day than the second.
     ********************************************************/
    isAfterDay (value: T, comparing: T): boolean

    /*********************************************************
     * isSameDay
     *
     * @description
     * Whether both dates are on the same day.
     ********************************************************/
    isSameDay (date: T, comparing: T): boolean

    /*********************************************************
     * isSameMonth
     *
     * @description
     * Whether both dates are in the same month.
     ********************************************************/
    isSameMonth (date: T, comparing: T): boolean

    /*********************************************************
     * isSameYear
     *
     * @description
     * Whether both dates are in the same year.
     ********************************************************/
    isSameYear (value: T, comparing: T): boolean

    /*********************************************************
     * isBefore
     *
     * @description
     * Whether the first date is before the second.
     ********************************************************/
    isBefore (date: T, comparing: T): boolean

    /*********************************************************
     * isEqual
     *
     * @description
     * Whether both dates are the same instant.
     ********************************************************/
    isEqual (date: T, comparing: T): boolean

    /*********************************************************
     * isValid
     *
     * @description
     * Whether the value is a valid date.
     ********************************************************/
    isValid (date: any): boolean

    /*********************************************************
     * isWithinRange
     *
     * @description
     * Whether the date falls inside the range.
     ********************************************************/
    isWithinRange (date: T, range: [T, T]): boolean

    /*********************************************************
     * addMinutes
     *
     * @description
     * The date plus a number of minutes.
     ********************************************************/
    addMinutes (date: T, amount: number): T

    /*********************************************************
     * addHours
     *
     * @description
     * The date plus a number of hours.
     ********************************************************/
    addHours (date: T, amount: number): T

    /*********************************************************
     * addDays
     *
     * @description
     * The date plus a number of days.
     ********************************************************/
    addDays (date: T, amount: number): T

    /*********************************************************
     * addWeeks
     *
     * @description
     * The date plus a number of weeks.
     ********************************************************/
    addWeeks (date: T, amount: number): T

    /*********************************************************
     * addMonths
     *
     * @description
     * The date plus a number of months.
     ********************************************************/
    addMonths (date: T, amount: number): T

    /*********************************************************
     * getYear
     *
     * @description
     * Year of the date.
     ********************************************************/
    getYear (date: T): number

    /*********************************************************
     * setYear
     *
     * @description
     * The date with another year.
     ********************************************************/
    setYear (date: T, year: number): T

    /*********************************************************
     * getDiff
     *
     * @description
     * Difference between two dates, in the given unit.
     ********************************************************/
    getDiff (date: T, comparing: T | string, unit?: string): number

    /*********************************************************
     * getWeekArray
     *
     * @description
     * Days of the month of the date, grouped by week.
     ********************************************************/
    getWeekArray (date: T, firstDayOfWeek?: number | string): T[][]

    /*********************************************************
     * getWeekdays
     *
     * @description
     * Names of the days of the week, from the first day of the week.
     ********************************************************/
    getWeekdays (firstDayOfWeek?: number | string): string[]

    /*********************************************************
     * getMonth
     *
     * @description
     * Month of the date, from 0.
     ********************************************************/
    getMonth (date: T): number

    /*********************************************************
     * setMonth
     *
     * @description
     * The date with another month.
     ********************************************************/
    setMonth (date: T, month: number): T

    /*********************************************************
     * getDate
     *
     * @description
     * Day of the month of the date.
     ********************************************************/
    getDate (date: T): number

    /*********************************************************
     * setDate
     *
     * @description
     * The date with another day of the month.
     ********************************************************/
    setDate (date: T, day: number): T

    /*********************************************************
     * getNextMonth
     *
     * @description
     * First day of the next month.
     ********************************************************/
    getNextMonth (date: T): T

    /*********************************************************
     * getPreviousMonth
     *
     * @description
     * First day of the previous month.
     ********************************************************/
    getPreviousMonth (date: T): T

    /*********************************************************
     * getHours
     *
     * @description
     * Hours of the date.
     ********************************************************/
    getHours (date: T): number

    /*********************************************************
     * setHours
     *
     * @description
     * The date with other hours.
     ********************************************************/
    setHours (date: T, hours: number): T

    /*********************************************************
     * getMinutes
     *
     * @description
     * Minutes of the date.
     ********************************************************/
    getMinutes (date: T): number

    /*********************************************************
     * setMinutes
     *
     * @description
     * The date with other minutes.
     ********************************************************/
    setMinutes (date: T, minutes: number): T
}
