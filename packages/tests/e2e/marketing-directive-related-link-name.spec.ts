/**
 * #1786 — `.directive-related__link` : le nom accessible contient le texte visible (WCAG 2.5.3).
 * Run : MARKETING_BASE_URL=http://localhost:3011 npm exec -w @origam/tests -- playwright test \
 *         --config=playwright.marketing.config.ts marketing-directive-related-link-name
 */
import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

test('fiche directive : les liens « related » n\'ont pas d\'aria-label divergent du texte visible', async ({ page }) => {
    await page.goto('/directives/click-outside', { waitUntil: 'load' })
    await expect(page.locator('.directive-related__link').first()).toBeVisible()
    expect(await page.locator('.directive-related__link[aria-label]').count()).toBe(0)

    const { violations } = await new AxeBuilder({ page }).withRules(['label-content-name-mismatch']).analyze()
    expect(violations.flatMap(v => v.nodes).filter(n => n.html.includes('directive-related'))).toEqual([])
})
