/**
 * #1790 — Theme Builder, Bordure > Couleur : la grille de pastilles tient dans le rail (rien de rogné).
 * Run : MARKETING_BASE_URL=http://localhost:3011 npm exec -w @origam/tests -- playwright test \
 *         --config=playwright.marketing.config.ts marketing-theming-color-grid-clip
 */
import { expect, test } from '@playwright/test'
import { requireMarketingDb } from './_support/require-marketing-db'

requireMarketingDb()

for (const width of [1440, 390]) {
    test(`pastilles de couleur de bordure entièrement dans le rail à ${ width }px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 900 })
        await page.goto('/theming', { waitUntil: 'load' })
        await page.locator('[data-cy="theming-nav-item-btn"]').waitFor({ state: 'visible', timeout: 15_000 })
        await page.waitForFunction(() => (document.querySelector('#__nuxt') as unknown as { __vue_app__?: { config: { globalProperties: { $nuxt?: { isHydrating?: boolean } } } } } | null)?.__vue_app__?.config.globalProperties.$nuxt?.isHydrating === false)
        const group = page.locator('[data-cy="theming-prop-group-border"]')
        if (!(await group.evaluate(el => el.hasAttribute('open')))) await group.locator('summary').click()
        const grid = page.locator('[data-cy="theming-prop-border"] .tbc-color__grid')
        await grid.scrollIntoViewIfNeeded()
        const clipped = await grid.evaluate(el => {
            // Avant le correctif la grille (4 colonnes fixes) débordait du rail et de la fenêtre : « Success » sortait à droite.
            const limit = Math.min(el.parentElement!.getBoundingClientRect().right, document.documentElement.clientWidth)
            return [...el.querySelectorAll('.tbc-color__option-label')].filter(l => l.getBoundingClientRect().right > limit + 0.5).map(l => l.textContent)
        })
        expect(clipped).toEqual([])
    })
}
