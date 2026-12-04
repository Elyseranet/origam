import { expect, test } from '@playwright/test'
import { openBench } from './_support/bench'
import { loadScenes } from './_support/scenes'

/**
 * Migrated from `e2e/theme-props-1745.spec.ts` (Histoire, #1727 L6). Test bodies unchanged apart from the navigation.
 */

/**
 * #1745 — props thémables manquantes : Pagination (rounded), Picker
 * (rounded / border / elevation), Chart (border). Chaque assertion mesure le
 * style CALCULE dans un vrai navigateur (jamais jsdom : il ne résout pas var()).
 *
 * Variants (0-based) : Pagination 21 « Prop — rounded », Picker 7
 * « Prop — rounded / border / elevation », Chart 12 « Prop — border ».
 */
const scene = loadScenes('theme-props-1745')

test.describe('#1745 — props thémables', () => {
    test.setTimeout(90000)

    test('Pagination rounded repeint les boutons de page', async ({ page }) => {
        const sb = await openBench(page, scene('OrigamPagination::#21'))
        await expect(sb.locator('[data-cy="pagination-rounded-full"]')).toBeVisible({ timeout: 30000 })
        const radius = (cy: string) => sb.locator(`[data-cy="${cy}"] .origam-pagination__item .origam-btn`).first()
            .evaluate((el) => parseFloat(getComputedStyle(el).borderTopLeftRadius))
        expect(await radius('pagination-rounded-default')).toBeGreaterThan(0)
        expect(await radius('pagination-rounded-default')).toBeLessThan(100)
        expect(await radius('pagination-rounded-none')).toBe(0)
        expect(await radius('pagination-rounded-full')).toBeGreaterThan(100)
    })

    test('Picker rounded / border / elevation', async ({ page }) => {
        const sb = await openBench(page, scene('OrigamPicker::#7'))
        await expect(sb.locator('[data-cy="picker-surface-set"]')).toBeVisible({ timeout: 30000 })
        const read = (cy: string) => sb.locator(`[data-cy="${cy}"]`).evaluate((el) => {
            const cs = getComputedStyle(el)
            return { radius: cs.borderTopLeftRadius, border: cs.borderTopWidth, shadow: cs.boxShadow }
        })
        const base = await read('picker-surface-default')
        const themed = await read('picker-surface-set')
        expect(themed.radius).toBe('0px')
        expect(base.radius).not.toBe('0px')
        expect(themed.border).toBe('3px')
        expect(themed.shadow).not.toBe(base.shadow)
    })

    test('Chart border pose un filet sur la surface', async ({ page }) => {
        const sb = await openBench(page, scene('OrigamChart::#12'))
        const charts = sb.locator('[data-cy^="chart-border-"]')
        await expect(charts.nth(1)).toBeVisible({ timeout: 30000 })
        const w = (i: number) => charts.nth(i).evaluate((el) => getComputedStyle(el).borderTopWidth)
        expect(await w(1)).toBe('3px')
        expect(await w(0)).not.toBe('3px')
    })
})
