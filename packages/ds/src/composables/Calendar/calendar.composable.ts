import { computed, type ComputedRef } from 'vue'

import {
    CALENDAR_DAYS_PER_WEEK,
    CALENDAR_DEFAULT_EVENT_DURATION_MIN,
    CALENDAR_MIN_EVENT_HEIGHT_MIN,
    CALENDAR_MINUTES_PER_HOUR,
    CALENDAR_MONTH_GRID_WEEKS,
    CALENDAR_MS_PER_MINUTE
} from '../../consts/Calendar/calendar.const'

import { CALENDAR_NAVIGATE, CALENDAR_VIEW } from '../../enums/Calendar/calendar.enum'

import type { ICalendarAgendaEntry, ICalendarTimeSlot, IUseCalendarOptions } from '../../interfaces/Calendar/calendar.interface'
import type { IEvent } from '../../interfaces/Calendar/event.interface'

import type { TCalendarNavigate, TCalendarView } from '../../types/Calendar/calendar.type'

import {
    addDays,
    addMonths,
    addWeeks,
    buildMonthMatrix,
    diffMinutes,
    endOfMonth,
    endOfWeekFixed,
    isAfter,
    isBefore,
    isSameDay,
    isSameMonth,
    startOfDay,
    startOfMonth,
    startOfWeekFixed,
    toDate
} from '../../utils/Calendar/date.util'

import { endOfDay } from '../../utils/Commons/date.util'

import { expandRecurrence } from '../../utils/Calendar/rrule.util'

export type { ICalendarAgendaEntry, ICalendarTimeSlot } from '../../interfaces/Calendar/calendar.interface'

/*********************************************************
 * NAVIGATION_STEP
 *
 * @description
 * Internal navigation step lookup. Reads cleaner than a `switch` inside
 * `navigate(...)`.
 ********************************************************/
const NAVIGATION_STEP: Record<
    TCalendarView,
    (date: Date, direction: 1 | -1) => Date
> = {
    [CALENDAR_VIEW.MONTH]: (date, direction) => addMonths(date, direction),
    [CALENDAR_VIEW.WEEK]: (date, direction) => addWeeks(date, direction),
    [CALENDAR_VIEW.DAY]: (date, direction) => addDays(date, direction),
    [CALENDAR_VIEW.AGENDA]: (date, direction) => addMonths(date, direction)
}

/**
 * Stateless calendar engine for `<OrigamCalendar>`: computes the visible date range for month,
 * week, day and agenda views, expands recurring events and exposes pure grid builders. Every
 * input is a thunk, so it can be driven from props or a parent store without re-instantiation.
 *
 * Methods (`navigate`, `setView`, `buildXxxGrid`) are intentionally
 * **not** wrapped in computeds — they're pure functions / side-effect
 * channels. The reactive surface is `expandedEvents` +
 * `visibleDateRange`, which depend on every input thunk.
 *
 * @example
 * ```ts
 * import { useCalendar } from 'origam/composables'
 *
 * // Every option is a getter, so the grids follow reactive sources.
 * const calendar = useCalendar(
 *     {
 *         events: () => [],
 *         view: () => 'month',
 *         currentDate: () => new Date(2026, 0, 15),
 *         firstDayOfWeek: () => 1,
 *         slotDuration: () => 30,
 *         dayStartHour: () => 8,
 *         dayEndHour: () => 20
 *     },
 *     (view) => console.log('view changed to', view),
 *     (date) => console.log('date changed to', date)
 * )
 * const { visibleDateRange, buildMonthGrid, eventsOnDay } = calendar
 * ```
 *
 * @example Month grid driven from props
 * ```vue
 * <script setup lang="ts">
 * import { computed, ref } from 'vue'
 * import { useCalendar } from 'origam/composables'
 * import type { IEvent } from 'origam/interfaces'
 *
 * const events = ref<IEvent[]>([])
 * const currentDate = ref(new Date())
 * const view = ref<'month' | 'week' | 'day' | 'agenda'>('month')
 *
 * const { visibleDateRange, buildMonthGrid, expandedEvents, navigate } = useCalendar(
 *   {
 *     events: () => events.value,
 *     view: () => view.value,
 *     currentDate: () => currentDate.value,
 *     firstDayOfWeek: () => 1,
 *     slotDuration: () => 30,
 *     dayStartHour: () => 8,
 *     dayEndHour: () => 20,
 *   },
 *   (v) => { view.value = v },
 *   (d) => { currentDate.value = d }
 * )
 *
 * const weeks = computed(() => buildMonthGrid(currentDate.value))
 * </script>
 * ```
 */
export function useCalendar (
    options: IUseCalendarOptions,
    setView?: (view: TCalendarView) => void,
    setCurrentDate?: (date: Date) => void
) {
    /*********************************************************
     * visibleDateRange
     *
     * @description
     * Visible date range based on the current view. Used to filter
     * events and decide where to point the recurrence expander.
     * - `month`: first/last day of the month grid (6 weeks).
     * - `week`: snapped Sunday/Monday → Saturday/Sunday.
     * - `day`: that day's 00:00 → 23:59:59.
     * - `agenda`: same as month (we show one month worth of events).
     ********************************************************/
    const visibleDateRange: ComputedRef<{ start: Date, end: Date }> = computed(() => {
        const view = options.view()
        const date = options.currentDate()
        const firstDayOfWeek = options.firstDayOfWeek()
        switch (view) {
            case CALENDAR_VIEW.MONTH:
            case CALENDAR_VIEW.AGENDA: {
                const monthStart = startOfMonth(date)
                const gridStart = startOfWeekFixed(monthStart, firstDayOfWeek)
                /*********************************************************
                 * Month grid
                 *
                 * @description
                 * Always 6 rows of 7 days, so the height stays the same across
                 * months.
                 ********************************************************/
                const gridEnd = addDays(gridStart, CALENDAR_MONTH_GRID_WEEKS * CALENDAR_DAYS_PER_WEEK - 1)
                return { start: gridStart, end: gridEnd }
            }
            case CALENDAR_VIEW.WEEK:
                return {
                    start: startOfWeekFixed(date, firstDayOfWeek),
                    end: endOfWeekFixed(date, firstDayOfWeek)
                }
            case CALENDAR_VIEW.DAY:
            default:
                return { start: startOfDay(date), end: endOfDay(date) }
        }
    })

    /*********************************************************
     * expandedEvents
     *
     * @description
     * Recurring events are expanded, filtered to the visible range and sorted
     * by start. Equal starts are ordered by `id`, so concurrent events always
     * come out in the same order.
     ********************************************************/
    const expandedEvents: ComputedRef<Array<IEvent>> = computed(() => {
        const range = visibleDateRange.value
        const raw = options.events()
        const out: Array<IEvent> = []
        for (const event of raw) {
            for (const occ of expandRecurrence(event, range)) {
                out.push(occ)
            }
        }
        out.sort((a, b) => {
            const aTime = toDate(a.start)?.getTime() ?? 0
            const bTime = toDate(b.start)?.getTime() ?? 0
            if (aTime !== bTime) return aTime - bTime
            return String(a.id).localeCompare(String(b.id))
        })
        return out
    })

    /*********************************************************
     * navigate
     *
     * @description
     * Emits the new date through the optional `setCurrentDate` callback, which
     * `<origam-calendar>` binds to `v-model:currentDate`.
     ********************************************************/
    function navigate (direction: TCalendarNavigate): void {
        const view = options.view()
        const current = options.currentDate()
        let next: Date
        if (direction === CALENDAR_NAVIGATE.TODAY) {
            next = new Date()
        } else {
            const step = direction === CALENDAR_NAVIGATE.NEXT ? 1 : -1
            next = NAVIGATION_STEP[view](current, step)
        }
        const min = options.minDate?.() ?? null
        const max = options.maxDate?.() ?? null
        if (min && isBefore(next, min)) next = new Date(min.getTime())
        if (max && isAfter(next, max)) next = new Date(max.getTime())
        setCurrentDate?.(next)
    }

    function setViewProxy (next: TCalendarView): void {
        setView?.(next)
    }

    /*********************************************************
     * buildMonthGrid
     *
     * @description
     * The 6 by 7 matrix of the month view. Dates are at local midnight, so
     * they compare with `isSameDay` without a time of day getting in the way.
     ********************************************************/
    function buildMonthGrid (date: Date): Array<Array<Date>> {
        return buildMonthMatrix(date, options.firstDayOfWeek())
    }

    /*********************************************************
     * buildDayGrid
     *
     * @description
     * The slots of one day, that is one column of the week timeline.
     ********************************************************/
    function buildDayGrid (date: Date): Array<ICalendarTimeSlot> {
        const startHour = options.dayStartHour()
        const endHour = options.dayEndHour()
        const slotDuration = options.slotDuration()
        const slots: Array<ICalendarTimeSlot> = []
        const base = startOfDay(date)
        const totalMinutes = (endHour - startHour) * CALENDAR_MINUTES_PER_HOUR
        for (let offsetMin = 0; offsetMin < totalMinutes; offsetMin += slotDuration) {
            const slotDate = new Date(base)
            slotDate.setHours(startHour, 0, 0, 0)
            slotDate.setMinutes(slotDate.getMinutes() + offsetMin)
            slots.push({
                date: slotDate,
                durationMin: slotDuration,
                isHourMark: slotDate.getMinutes() === 0
            })
        }
        return slots
    }

    /*********************************************************
     * buildWeekGrid
     *
     * @description
     * The seven columns of the week timeline, each one a day grid.
     ********************************************************/
    function buildWeekGrid (date: Date): Array<Array<ICalendarTimeSlot>> {
        const firstDayOfWeek = options.firstDayOfWeek()
        const start = startOfWeekFixed(date, firstDayOfWeek)
        const columns: Array<Array<ICalendarTimeSlot>> = []
        for (let i = 0; i < CALENDAR_DAYS_PER_WEEK; i++) {
            columns.push(buildDayGrid(addDays(start, i)))
        }
        return columns
    }

    /*********************************************************
     * buildAgenda
     *
     * @description
     * Events grouped by day, in ascending order, over the visible range (one
     * month).
     ********************************************************/
    function buildAgenda (range?: { start: Date, end: Date }): Array<ICalendarAgendaEntry> {
        const effectiveRange = range ?? visibleDateRange.value
        const map = new Map<string, ICalendarAgendaEntry>()
        for (const event of expandedEvents.value) {
            const start = toDate(event.start)
            if (!start) continue
            if (start.getTime() < effectiveRange.start.getTime()) continue
            if (start.getTime() > effectiveRange.end.getTime()) continue
            const key = `${start.getFullYear()}-${start.getMonth()}-${start.getDate()}`
            if (!map.has(key)) {
                map.set(key, { date: startOfDay(start), events: [] })
            }
            map.get(key)!.events.push(event)
        }
        return [...map.values()].sort(
            (a, b) => a.date.getTime() - b.date.getTime()
        )
    }

    /*********************************************************
     * eventsOnDay
     *
     * @description
     * Events that intersect a given day, for the month grid and for the day
     * and week views.
     ********************************************************/
    function eventsOnDay (day: Date): Array<IEvent> {
        return expandedEvents.value.filter((event) => {
            const start = toDate(event.start)
            if (!start) return false
            const end = event.end ? toDate(event.end) : start
            if (!end) return false
            return isSameDay(start, day)
                || isSameDay(end, day)
                || (isBefore(start, day) && isAfter(end, day))
        })
    }

    /*********************************************************
     * positionEvent
     *
     * @description
     * Vertical position of an event on the timeline, in pixels, at `pxPerMin`
     * pixels per minute.
     ********************************************************/
    function positionEvent (event: IEvent, dayStart: Date, pxPerMin: number): { top: number, height: number } | null {
        const start = toDate(event.start)
        if (!start) return null
        const end = event.end
            ? toDate(event.end)
            : new Date(start.getTime() + CALENDAR_DEFAULT_EVENT_DURATION_MIN * CALENDAR_MS_PER_MINUTE)
        if (!end) return null
        const top = Math.max(0, diffMinutes(dayStart, start) * pxPerMin)
        const height = Math.max(pxPerMin * CALENDAR_MIN_EVENT_HEIGHT_MIN, diffMinutes(start, end) * pxPerMin)
        return { top, height }
    }

    return {
        visibleDateRange,
        expandedEvents,
        navigate,
        setView: setViewProxy,
        buildMonthGrid,
        buildWeekGrid,
        buildDayGrid,
        buildAgenda,
        eventsOnDay,
        positionEvent,
        helpers: {
            isSameDay,
            isSameMonth,
            startOfDay,
            startOfMonth,
            endOfMonth,
            addDays,
            addMonths,
            addWeeks,
            diffMinutes,
            toDate
        }
    }
}
