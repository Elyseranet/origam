import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * #1727 lot L0, G3 — a SCOPED slot through a bench test component.
 * Migrated from `e2e/calendar.spec.ts` ("#day slot replaces the default
 * month-cell content", Variant `Slots - Day`): the slot receives `{ date,
 * events, isToday }` and cannot travel in a JSON scene, so `test:CalendarDaySlot`
 * supplies it and the scene only names the fixture.
 *
 * Stronger than the Histoire test, which only asked for one count to be visible:
 * the counts the slot renders must add up to the 15 fixture events, i.e. the slot
 * really received each day's `events`.
 */
test.describe('OrigamCalendar — #day scoped slot (G3)', () => {
    test('#day slot replaces the default month-cell content with per-day event counts', async ({ page }) => {
        await openBench(page, instance('test:CalendarDaySlot', { 'data-cy': 'cal-slot-day-cal' }, { id: 'cal' }))

        const counts = page.locator('[data-cy="cal-slot-day-cal"] [data-cy="custom-day-count"]')
        await expect(counts.first()).toBeVisible()

        const total = (await counts.allTextContents()).reduce((sum, text) => sum + Number(text), 0)
        expect(total).toBe(15)
    })
})
