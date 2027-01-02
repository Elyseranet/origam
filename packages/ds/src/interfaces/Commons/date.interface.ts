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
    /** Creates a date from a value; without one, now. */
    date (value?: any): T | null

    /** Formats a date with a named or custom pattern. */
    format (date: T, formatString: string): string

    /** Converts an adapter date to a native `Date`. */
    toJsDate (value: T): Date

    /** Reads an ISO 8601 date string. */
    parseISO (date: string): T

    /** Writes a date as an ISO 8601 string. */
    toISO (date: T): string

    /** First instant of the day of the date. */
    startOfDay (date: T): T

    /** Last instant of the day of the date. */
    endOfDay (date: T): T

    /** First day of the week of the date. */
    startOfWeek (date: T, firstDayOfWeek?: number | string): T

    /** Last day of the week of the date. */
    endOfWeek (date: T): T

    /** First day of the month of the date. */
    startOfMonth (date: T): T

    /** Last day of the month of the date. */
    endOfMonth (date: T): T

    /** First day of the year of the date. */
    startOfYear (date: T): T

    /** Last day of the year of the date. */
    endOfYear (date: T): T

    /** Whether the first date is after the second. */
    isAfter (date: T, comparing: T): boolean

    /** Whether the first date is on a later day than the second. */
    isAfterDay (value: T, comparing: T): boolean

    /** Whether both dates are on the same day. */
    isSameDay (date: T, comparing: T): boolean

    /** Whether both dates are in the same month. */
    isSameMonth (date: T, comparing: T): boolean

    /** Whether both dates are in the same year. */
    isSameYear (value: T, comparing: T): boolean

    /** Whether the first date is before the second. */
    isBefore (date: T, comparing: T): boolean

    /** Whether both dates are the same instant. */
    isEqual (date: T, comparing: T): boolean

    /** Whether the value is a valid date. */
    isValid (date: any): boolean

    /** Whether the date falls inside the range. */
    isWithinRange (date: T, range: [T, T]): boolean

    /** The date plus a number of minutes. */
    addMinutes (date: T, amount: number): T

    /** The date plus a number of hours. */
    addHours (date: T, amount: number): T

    /** The date plus a number of days. */
    addDays (date: T, amount: number): T

    /** The date plus a number of weeks. */
    addWeeks (date: T, amount: number): T

    /** The date plus a number of months. */
    addMonths (date: T, amount: number): T

    /** Year of the date. */
    getYear (date: T): number

    /** The date with another year. */
    setYear (date: T, year: number): T

    /** Difference between two dates, in the given unit. */
    getDiff (date: T, comparing: T | string, unit?: string): number

    /** Days of the month of the date, grouped by week. */
    getWeekArray (date: T, firstDayOfWeek?: number | string): T[][]

    /** Names of the days of the week, from the first day of the week. */
    getWeekdays (firstDayOfWeek?: number | string): string[]

    /** Month of the date, from 0. */
    getMonth (date: T): number

    /** The date with another month. */
    setMonth (date: T, month: number): T

    /** Day of the month of the date. */
    getDate (date: T): number

    /** The date with another day of the month. */
    setDate (date: T, day: number): T

    /** First day of the next month. */
    getNextMonth (date: T): T

    /** First day of the previous month. */
    getPreviousMonth (date: T): T

    /** Hours of the date. */
    getHours (date: T): number

    /** The date with other hours. */
    setHours (date: T, hours: number): T

    /** Minutes of the date. */
    getMinutes (date: T): number

    /** The date with other minutes. */
    setMinutes (date: T, minutes: number): T
}
