import type { TColor } from '../../types/Commons/color.type'
import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type { IBorderProps } from '../Commons/border.interface'
import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { IDensityProps } from '../Commons/density.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IEvent } from './event.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'

import type {
    TCalendarNavigate,
    TCalendarTimeFormat,
    TCalendarView
} from '../../types/Calendar/calendar.type'
import type { TIntent } from '../../types/Commons/intent.type'

/**
 * Props for `<OrigamCalendar>`. Two-way bindings on `view` and
 * `currentDate` so the parent can sync with router state or persist
 * across page reloads without owning a watcher.
 *
 * The full cross-cutting surface (color, bgColor, rounded, elevation,
 * border, density, dimension, padding, margin) is inherited from the
 * Commons interfaces and consumed via the standard composables, so the
 * calendar paints / sizes / spaces like any other origam component.
 */
export interface ICalendarComponentProps
    extends ICommonsComponentProps,
        IColorProps,
        IBgColorProps,
        IRoundedProps,
        IElevationProps,
        IBorderProps,
        IDensityProps,
        IDimensionProps,
        IPaddingProps,
        IMarginProps {
    /*********************************************************
     * Fill of the calendar BODY (root surface + day cells), distinct from `bgColor` which paints
     * the toolbar only (#1761). Same value space as `bgColor`: intent or CSS colour.
     ********************************************************/
    bodyBgColor?: TColor
    /** Active view mode. v-model:view. */
    view?: TCalendarView
    /** Anchor date. v-model:currentDate. */
    currentDate?: Date | string
    /** Event list. Recurring events are expanded internally. */
    events?: Array<IEvent>
    /**
     * First weekday rendered as the leftmost column. `1` (Monday) for
     * EU/ISO, `0` (Sunday) for US. Default `1`.
     */
    firstDayOfWeek?: 0 | 1 | 2 | 3 | 4 | 5 | 6
    /** Clock format for time labels. Default `'24h'`. */
    timeFormat?: TCalendarTimeFormat
    /** BCP 47 locale tag — drives weekday / month names. */
    locale?: string
    /** Enable drag-select on the grid. Default `true`. */
    selectable?: boolean
    /**
     * Which property of `IEvent` to read for colouring. Default
     * `'category'`. Setting to `'color'` makes the calendar use the
     * direct override exclusively.
     */
    eventColorKey?: 'category' | 'color' | string
    /**
     * Map category string → intent / CSS colour. Skip the prop to
     * fall back to the neutral surface for all categories.
     */
    categoryColors?: Record<string, TIntent | string>
    /** Tint Saturday + Sunday in month / week views. Default `true`. */
    weekendHighlight?: boolean
    /**
     * Render a leading ISO week-number column. Useful for project /
     * billing calendars. Default `false`.
     */
    showWeekNumbers?: boolean
    /** First hour rendered in week / day views. Default `0`. */
    dayStartHour?: number
    /** Last hour rendered in week / day views. Default `24`. */
    dayEndHour?: number
    /**
     * Minutes per row in the timeline. `30` for half-hour granularity
     * (default), `15` for fine-grained drag-create, `60` for compact.
     */
    slotDuration?: number
    /** Lower navigation bound. The toolbar disables `<` past this. */
    minDate?: Date | string
    /** Upper navigation bound. The toolbar disables `>` past this. */
    maxDate?: Date | string
    /**
     * Cells to grey out. Accepts an array (Dates or ISO strings) or a
     * predicate when the disabling rule is too dynamic to enumerate.
     */
    disabledDates?: Array<Date | string> | ((d: Date) => boolean)
}

/**
 * Default values applied by `<OrigamCalendar>` and consumed by the
 * composable. Kept here as a single source of truth for the
 * "non-undefined" prop surface — the SFC still inlines the literals
 * inside `withDefaults` (cf. CLAUDE.md rule), this interface is for
 * the composable to type its merged options.
 */
export interface IResolvedCalendarOptions {
    view: TCalendarView
    currentDate: Date
    events: Array<IEvent>
    firstDayOfWeek: number
    timeFormat: TCalendarTimeFormat
    locale: string
    selectable: boolean
    eventColorKey: string
    categoryColors: Record<string, TIntent | string>
    weekendHighlight: boolean
    showWeekNumbers: boolean
    dayStartHour: number
    dayEndHour: number
    slotDuration: number
    minDate: Date | null
    maxDate: Date | null
    disabledDatesPredicate: (date: Date) => boolean
}

/**
 * Emits surfaced by `<OrigamCalendar>`. Mirrors the doc — every
 * payload is plain serialisable data (Date instances + the original
 * event reference) so consumers can forward them through a Pinia
 * action or a websocket without unwrapping refs.
 */
export interface ICalendarEmits {
    /*********************************************************
     * update:view
     *
     * @description
     * Fired when the user switches view (month/week/day/agenda). Supports v-model:view.
     ********************************************************/
    (e: 'update:view', view: TCalendarView): void
    /*********************************************************
     * update:currentDate
     *
     * @description
     * Fired when the anchor date changes via navigation. Supports v-model:currentDate.
     ********************************************************/
    (e: 'update:currentDate', date: Date): void
    /*********************************************************
     * event-click
     *
     * @description
     * Fired when the user clicks an event chip or block. Payload: the event object + DOM event.
     ********************************************************/
    (e: 'event-click', calendarEvent: IEvent, originalDOMEvent: MouseEvent): void
    /*********************************************************
     * date-click
     *
     * @description
     * Fired when the user clicks an empty day cell.
     ********************************************************/
    (e: 'date-click', date: Date): void
    /*********************************************************
     * range-select
     *
     * @description
     * Fired when the user finishes a drag-select. Payload: start and end Date of the selection.
     ********************************************************/
    (e: 'range-select', start: Date, end: Date): void
    /*********************************************************
     * create-event-request
     *
     * @description
     * Fires alongside range-select as a semantic alias for "user wants to create an event here".
     ********************************************************/
    (e: 'create-event-request', start: Date, end: Date): void
    /*********************************************************
     * view-change
     *
     * @description
     * Alias of update:view for consumers not using v-model.
     ********************************************************/
    (e: 'view-change', view: TCalendarView): void
    /*********************************************************
     * navigate
     *
     * @description
     * Fired when the user clicks prev / next / today. Payload: "prev", "next" or "today".
     ********************************************************/
    (e: 'navigate', direction: TCalendarNavigate): void
}

/**
 * Slot signatures. The default toolbar can be replaced wholesale via
 * `#header`, individual day cells via `#day` / `#dayHeader`, and the
 * event card via `#event`. Empty agenda state via `#empty`.
 */
export interface ICalendarSlots {
    header?: (bindings: ICalendarHeaderSlotBindings) => any
    event?: (bindings: ICalendarEventSlotBindings) => any
    day?: (bindings: ICalendarDaySlotBindings) => any
    dayHeader?: (bindings: { date: Date }) => any
    empty?: (bindings: { view: TCalendarView }) => any
}

/** Bindings handed to the `#event` slot — one per visible event. */
export interface ICalendarEventSlotBindings {
    event: IEvent
    view: TCalendarView
    isPast: boolean
    isToday: boolean
}

/** Bindings handed to the `#day` slot — one per cell in month view. */
export interface ICalendarDaySlotBindings {
    date: Date
    events: Array<IEvent>
    isToday: boolean
    isPast: boolean
    isOutside: boolean
    isWeekend: boolean
    isDisabled: boolean
}

/** Bindings handed to the `#header` slot — full toolbar replacement. */
export interface ICalendarHeaderSlotBindings {
    view: TCalendarView
    title: string
    canPrev: boolean
    canNext: boolean
    setView: (next: TCalendarView) => void
    navigate: (direction: TCalendarNavigate) => void
}

/** Composable options — strict version of the props after defaulting. */
export interface IUseCalendarOptions {
    events: () => Array<IEvent>
    view: () => TCalendarView
    currentDate: () => Date
    firstDayOfWeek: () => number
    slotDuration: () => number
    dayStartHour: () => number
    dayEndHour: () => number
    minDate?: () => Date | null
    maxDate?: () => Date | null
    locale?: () => string
}

/**
 * Time-slot descriptor returned by `buildDayGrid` / `buildWeekGrid`.
 *
 * The grid is **not** event-aware — events are positioned absolutely
 * on top of the timeline using `diffMinutes(dayStart, event.start)`.
 * Decoupling the grid from the events lets us re-use the grid output
 * for the drag-select overlay without re-computing.
 */
export interface ICalendarTimeSlot {
    /** Top-of-slot Date (e.g. 09:30). */
    date: Date
    /** Slot duration in minutes (mirror of `options.slotDuration`). */
    durationMin: number
    /** True when the slot's hour mark falls on the hour. */
    isHourMark: boolean
}

/**
 * Agenda entry — one per day that has at least one event in the
 * visible window. Agenda view skips empty days; the `#empty` slot
 * fires when *no* event is in range.
 */
export interface ICalendarAgendaEntry {
    /*********************************************************
     * date
     *
     * @description
     * Day of the agenda entry.
     ********************************************************/
    date: Date
    /*********************************************************
     * events
     *
     * @description
     * Events of that day.
     ********************************************************/
    events: Array<IEvent>
}
