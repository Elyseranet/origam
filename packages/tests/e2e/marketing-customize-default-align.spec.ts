/**
 * marketing-customize-default-align.spec.ts — #1732
 *
 * Cible le site Nuxt (`playwright.marketing.config.ts`). Sur une fiche composant,
 * la bande « Personnaliser » montre le bloc « Default » collé au bord droit de la
 * ligne, jamais au milieu (la grille 1.2fr / 1fr le posait vers 55 % de la largeur).
 * On mesure l'écart entre le bord droit du bloc et le bord droit du contenu de la
 * ligne (bord droit moins padding droit) : il doit être nul, à 1440 et à 390 px.
 */

import { expect, test } from '@playwright/test'

const WIDTHS = [1440, 390]

for (const width of WIDTHS) {
    test(`#1732 — le défaut est collé au bord droit de la ligne à ${ width }px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 })
        await page.goto('/components/alert')

        const list = page.locator('[data-cy="component-customize-list"]')
        await expect(list).toBeVisible()
        await expect.poll(() => list.locator('.customize-list__default').count()).toBeGreaterThan(0)

        const gaps = await list.locator('.customize-list__item').evaluateAll(items => items.flatMap(item => {
            const def = item.querySelector('.customize-list__default')
            if (!def) return []
            const box = item.getBoundingClientRect()
            const pad = parseFloat(getComputedStyle(item).paddingRight)
            return [{
                gap: Math.abs((box.right - pad) - def.getBoundingClientRect().right),
                overflow: item.scrollWidth - item.clientWidth
            }]
        }))

        expect(gaps.length).toBeGreaterThan(0)
        for (const row of gaps) {
            expect(row.gap).toBeLessThanOrEqual(1)
            expect(row.overflow).toBeLessThanOrEqual(0)
        }
    })
}
