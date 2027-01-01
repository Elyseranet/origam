/*********************************************************
 * CALENDAR_VIEW
 *
 * @description
 * Top-level view modes of `<OrigamCalendar>`: month, week, day or agenda.
 ********************************************************/
export enum CALENDAR_VIEW {
    /*********************************************************
     * MONTH
     *
     * @description
     * Month grid.
     ********************************************************/
    MONTH = 'month',
    /*********************************************************
     * WEEK
     *
     * @description
     * One week with a time axis.
     ********************************************************/
    WEEK = 'week',
    /*********************************************************
     * DAY
     *
     * @description
     * One day with a time axis.
     ********************************************************/
    DAY = 'day',
    /*********************************************************
     * AGENDA
     *
     * @description
     * List of events by date.
     ********************************************************/
    AGENDA = 'agenda'
}

/**
 * Navigation direction passed to `useCalendar().navigate(...)` and the
 * `navigate` event. `TODAY` jumps to "now" regardless of the current
 * view.
 */
export enum CALENDAR_NAVIGATE {
    /*********************************************************
     * PREV
     *
     * @description
     * Previous period.
     ********************************************************/
    PREV = 'prev',
    /*********************************************************
     * NEXT
     *
     * @description
     * Next period.
     ********************************************************/
    NEXT = 'next',
    /*********************************************************
     * TODAY
     *
     * @description
     * The period that holds today.
     ********************************************************/
    TODAY = 'today'
}

/**
 * Clock format for time labels in week / day / agenda views.
 */
export enum CALENDAR_TIME_FORMAT {
    /*********************************************************
     * H12
     *
     * @description
     * 12-hour clock.
     ********************************************************/
    H12 = '12h',
    /*********************************************************
     * H24
     *
     * @description
     * 24-hour clock.
     ********************************************************/
    H24 = '24h'
}
