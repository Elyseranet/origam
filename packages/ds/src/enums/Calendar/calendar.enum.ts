/*********************************************************
 * CALENDAR_VIEW
 *
 * @description
 * Top-level view modes of `<OrigamCalendar>`: month, week, day or agenda.
 ********************************************************/
export enum CALENDAR_VIEW {
    /** Month grid. */
    MONTH = 'month',
    /** One week with a time axis. */
    WEEK = 'week',
    /** One day with a time axis. */
    DAY = 'day',
    /** List of events by date. */
    AGENDA = 'agenda'
}

/**
 * Navigation direction passed to `useCalendar().navigate(...)` and the
 * `navigate` event. `TODAY` jumps to "now" regardless of the current
 * view.
 */
export enum CALENDAR_NAVIGATE {
    /** Previous period. */
    PREV = 'prev',
    /** Next period. */
    NEXT = 'next',
    /** The period that holds today. */
    TODAY = 'today'
}

/**
 * Clock format for time labels in week / day / agenda views.
 */
export enum CALENDAR_TIME_FORMAT {
    /** 12-hour clock. */
    H12 = '12h',
    /** 24-hour clock. */
    H24 = '24h'
}
