import { expect, test } from '@playwright/test'

/**
 * #1745 — props thémables manquantes : Pagination (rounded), Picker
 * (rounded / border / elevation), Chart (border). Chaque assertion mesure le
 * style CALCULE dans un vrai navigateur (jamais jsdom : il ne résout pas var()).
 *
 * Variants (0-based) : Pagination 21 « Prop — rounded », Picker 7
 * « Prop — rounded / border / elevation », Chart 12 « Prop — border ».
 */
const url = (slug: string, idx: number) =>
    `/stories/story/components-stories-${slug}-story-vue?variantId=components-stories-${slug}-story-vue-${idx}`

test.describe('#1745 — props thémables', () => {
    test.setTimeout(90000)

    test('Pagination rounded repeint les boutons de page', async ({ page }) => {
        await page.goto(url('pagination-origampagination', 21), { waitUntil: 'domcontentloaded' })
        const sb = page.frameLocator('iframe[src*="__sandbox"]')
        await expect(sb.locator('[data-cy="pagination-rounded-full"]')).toBeVisible({ timeout: 30000 })
        const radius = (cy: string) => sb.locator(`[data-cy="${cy}"] .origam-pagination__item .origam-btn`).first()
            .evaluate((el) => parseFloat(getComputedStyle(el).borderTopLeftRadius))
        expect(await radius('pagination-rounded-default')).toBeGreaterThan(0)
        expect(await radius('pagination-rounded-default')).toBeLessThan(100)
        expect(await radius('pagination-rounded-none')).toBe(0)
        expect(await radius('pagination-rounded-full')).toBeGreaterThan(100)
    })

    test('Picker rounded / border / elevation', async ({ page }) => {
        await page.goto(url('picker-origampicker', 7), { waitUntil: 'domcontentloaded' })
        const sb = page.frameLocator('iframe[src*="__sandbox"]')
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
        await page.goto(url('chart-origamchart', 12), { waitUntil: 'domcontentloaded' })
        const sb = page.frameLocator('iframe[src*="__sandbox"]')
        const charts = sb.locator('[data-cy^="chart-border-"]')
        await expect(charts.nth(1)).toBeVisible({ timeout: 30000 })
        const w = (i: number) => charts.nth(i).evaluate((el) => getComputedStyle(el).borderTopWidth)
        expect(await w(1)).toBe('3px')
        expect(await w(0)).not.toBe('3px')
    })
})
