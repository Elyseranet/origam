/*********************************************************
 * Fixture events of `OrigamCalendar.story.vue` (#1727 L5b)
 *
 * @description
 * The story's 15 `FIXTURE_EVENTS` and `CATEGORY_COLORS`. `Date` objects cannot
 * travel in a JSON scene, but `ICalendarEvent.start` / `end` and
 * `currentDate` accept `string | Date`: the same instants are written as local
 * ISO strings (no `Z`, so they parse in the local zone like `new Date(y, m, d, h, min)`).
 ********************************************************/
const at = (day: number, hour: number, minute = 0): string =>
    `2026-05-${String(day).padStart(2, '0')}T${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:00`

export const REFERENCE_DATE = '2026-05-14T00:00:00'
export const EMPTY_REFERENCE_DATE = '2030-01-15T00:00:00'

export const CATEGORY_COLORS = {
    meeting: 'primary',
    focus: 'success',
    personal: 'warning',
    offsite: 'danger',
    travel: 'info'
}

export const FIXTURE_EVENTS = [
    { id: 1, title: 'Sprint planning', start: at(4, 10), end: at(4, 11, 30), category: 'meeting' },
    { id: 2, title: 'Design review', start: at(6, 14), end: at(6, 15), category: 'meeting' },
    { id: 3, title: 'Focus block', start: at(7, 9), end: at(7, 12), category: 'focus' },
    { id: 4, title: 'Lunch with Cécile', start: at(8, 12, 30), end: at(8, 13, 30), category: 'personal' },
    { id: 5, title: 'All-hands', start: at(11, 16), end: at(11, 17), category: 'meeting' },
    { id: 6, title: 'Token sync', start: at(13, 10), end: at(13, 10, 30), category: 'meeting' },
    { id: 7, title: 'Doctor appointment', start: at(14, 8, 30), end: at(14, 9, 30), category: 'personal' },
    { id: 8, title: 'Pair programming', start: at(14, 14), end: at(14, 16), category: 'focus' },
    { id: 9, title: 'Off-site Paris', start: at(15, 9), end: at(15, 18), category: 'offsite' },
    { id: 10, title: 'Off-site Paris', start: at(16, 9), end: at(16, 18), category: 'offsite' },
    { id: 11, title: 'Train to Lyon', start: at(18, 7, 30), end: at(18, 10), category: 'travel' },
    { id: 12, title: 'Demo day', start: at(20, 15), end: at(20, 17), category: 'meeting' },
    { id: 13, title: 'Retrospective', start: at(22, 11), end: at(22, 12), category: 'meeting' },
    { id: 14, title: 'Tokens hack', start: at(25, 9), end: at(25, 17), category: 'focus' },
    { id: 15, title: 'Birthday', start: at(28, 19), category: 'personal', allDay: true }
]
