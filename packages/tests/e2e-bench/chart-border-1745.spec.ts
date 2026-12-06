import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * #1745 — props thémables manquantes : Chart (border). Migrated from
 * `e2e/theme-props-1745.spec.ts` (#1727, L1; the Pagination and Picker tests of
 * that file belong to their own lots). Mesure le style CALCULE dans un vrai
 * navigateur (jamais jsdom : il ne résout pas var()).
 *
 * Variant « Prop — border » : two `OrigamChart` under a flex column, the second with `border="3px solid red"`.
 */
const FIXTURE_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const FIXTURE_SALES_SERIES = [
    { name: 'Sales 2025', data: [12, 18, 22, 19, 25, 32, 28, 33, 30, 36, 39, 42], color: 'primary' },
    { name: 'Sales 2026', data: [16, 22, 25, 23, 30, 38, 35, 41, 39, 45, 48, 52], color: 'success' }
]

test.describe('#1745 — props thémables', () => {
    test('Chart border pose un filet sur la surface', async ({ page }) => {
        const chart = (cy: string, extra: Record<string, unknown> = {}) =>
            instance('OrigamChart', { type: 'line', series: FIXTURE_SALES_SERIES, categories: FIXTURE_MONTHS, height: 200, 'data-cy': cy, ...extra }, { id: cy })
        const sb = await openBench(page, instance('html:div', { style: 'display: flex; flex-direction: column; gap: 16px;' }, {
            id: 'column',
            children: { default: [chart('chart-border-default'), chart('chart-border-set', { border: '3px solid red' })] }
        }))
        const charts = sb.locator('[data-cy^="chart-border-"]')
        await expect(charts.nth(1)).toBeVisible({ timeout: 30000 })
        const w = (i: number) => charts.nth(i).evaluate((el) => getComputedStyle(el).borderTopWidth)
        expect(await w(1)).toBe('3px')
        expect(await w(0)).not.toBe('3px')
    })
})
