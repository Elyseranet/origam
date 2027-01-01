/**
 * catalog-anatomy-scroll.spec.ts — #1738 : à 390 px le schéma d'anatomie défile au lieu de rétrécir.
 *
 * ⛔ Site Nuxt servi, avec Postgres semé.
 */
import { expect, test } from '@playwright/test'

for (const slug of ['number-field', 'alert'] as const) {
    test(`${ slug } : schéma à taille lisible, défilable au clavier, sans déborder la page`, async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 })
        await page.goto(`/components/${ slug }`, { waitUntil: 'load' })

        const region = page.locator('[data-cy="component-anatomy"] .anatomy-diagram')
        await region.scrollIntoViewIfNeeded()
        await expect(region).toHaveAccessibleName(/.+/)
        await expect(region.locator('svg')).toHaveAccessibleName(/.+/)
        expect((await region.locator('svg').boundingBox())!.width).toBeGreaterThanOrEqual(700)
        expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)

        await region.focus()
        await page.keyboard.press('ArrowRight')
        await expect.poll(() => region.evaluate(el => el.scrollLeft)).toBeGreaterThan(0)

        const fills = await region.locator('circle.anatomy-marker').evaluateAll(circles => [...new Set(circles.map(circle => getComputedStyle(circle).fill))])
        expect(fills).toHaveLength(1)
    })
}
