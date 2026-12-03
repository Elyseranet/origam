import { expect, test } from '@playwright/test'
import { benchEvents, instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartRadar — migrated from `e2e/chart-radar.spec.ts` (#1727).
 *
 * Two Histoire features are replaced here:
 * - the Events panel (`openEventsTab` / `eventLogItems`) → the bench's emit
 *   log, `benchEvents(page)`, newest first like Histoire's;
 * - `selectHstOption` on the mounted Variant → `setProps` on the mounted
 *   instance. ⛔ Not a new URL: these tests assert POST-MOUNT reactivity (C3),
 *   and a remount would pass on a component that ignores prop changes.
 *
 * Fixtures copied from `OrigamChartRadar.story.vue`; each `HstSelect` label
 * maps to the value it stood for there.
 */
const CHART = '[data-cy="origam-chart-radar"]'

const AXES_6 = ['Speed', 'Power', 'Agility', 'Stamina', 'Skill', 'Defence']
const AXES_5 = ['Speed', 'Power', 'Agility', 'Stamina', 'Skill']
const AXES_8 = ['Speed', 'Power', 'Agility', 'Stamina', 'Skill', 'Defence', 'Vision', 'Technique']

const PLAYERS_2 = [
    { name: 'Player A', data: [80, 65, 75, 90, 70, 60], color: 'primary' },
    { name: 'Player B', data: [55, 85, 60, 70, 90, 80], color: 'success' }
]
const PLAYERS_4 = [
    ...PLAYERS_2,
    { name: 'Player C', data: [70, 70, 80, 60, 75, 85], color: 'warning' },
    { name: 'Player D', data: [90, 55, 65, 80, 60, 70], color: 'danger' }
]

/** Variant « Events - point-click ». */
const EVENTS = instance('OrigamChartRadar', { series: PLAYERS_2, categories: AXES_6, height: 320 }, { id: 'radar' })

/** Variant « Functional » (its init-state). */
const FUNCTIONAL = instance('OrigamChartRadar', {
    series: PLAYERS_2,
    categories: AXES_6,
    height: 360,
    animated: true,
    animationDuration: 600,
    showTooltip: true,
    showLegend: true,
    legendPosition: 'bottom'
}, { id: 'radar' })

test.describe('OrigamChartRadar — point-click (#545)', () => {
    test('clicking a vertex marker emits point-click', async ({ page }) => {
        const sandbox = await openBench(page, EVENTS)
        const firstPoint = sandbox.locator('[data-cy^="origam-chart-point-"]').first()
        await expect(firstPoint).toBeVisible()
        await firstPoint.click()

        await expect(benchEvents(page).first()).toContainText('point-click', { timeout: 4000 })
    })

    test('activating a vertex marker with the keyboard emits point-click', async ({ page }) => {
        const sandbox = await openBench(page, EVENTS)
        const firstPoint = sandbox.locator('[data-cy^="origam-chart-point-"]').first()
        await expect(firstPoint).toBeVisible()
        await firstPoint.focus()
        await page.keyboard.press('Enter')

        await expect(benchEvents(page).first()).toContainText('point-click', { timeout: 4000 })
    })
})

test.describe('OrigamChartRadar — Functional Variant post-mount reactivity (C3)', () => {
    test('changing "Categories (spokes)" after mount changes the number of rendered spokes', async ({ page }) => {
        const sandbox = await openBench(page, FUNCTIONAL)
        const labels = sandbox.locator(`${ CHART } .origam-chart__radar-label`)
        await expect(labels).toHaveCount(6, { timeout: 6000 })

        await setProps(page, 'radar', { categories: AXES_8 })
        await expect(labels).toHaveCount(8)

        await setProps(page, 'radar', { categories: AXES_5 })
        await expect(labels).toHaveCount(5)
    })

    test('changing "Series count" after mount changes the number of rendered polygons', async ({ page }) => {
        const sandbox = await openBench(page, FUNCTIONAL)
        const polygons = sandbox.locator(`${ CHART } .origam-chart__polygon`)
        await expect(polygons).toHaveCount(2, { timeout: 6000 })

        await setProps(page, 'radar', { series: PLAYERS_4 })
        await expect(polygons).toHaveCount(4)

        await setProps(page, 'radar', { series: PLAYERS_2.slice(0, 1) })
        await expect(polygons).toHaveCount(1)
    })
})
