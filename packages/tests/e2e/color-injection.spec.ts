import { expect, test, type Page } from '@playwright/test'

/**
 * #1674 — a colour value must never produce more than one declaration.
 * Real browser: `getComputedStyle` is the verdict (jsdom cannot resolve this).
 */
const STORY = '/stories/story/components-stories-colorgradient-origamcolorgradient-story-vue'
const sandboxOf = (page: Page) => page.frameLocator('iframe[src*="__sandbox"]')

test.describe('isCssColor — injection de déclarations', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(STORY)
        await page.waitForLoadState('networkidle')
        await page.getByText('Injection guard', { exact: true }).first().click()
        await page.waitForTimeout(800)
    })

    test('une couleur légitime peint toujours', async ({ page }) => {
        const btn = sandboxOf(page).locator('[data-cy="inj-btn-legit"]').first()
        await expect(btn).toBeVisible({ timeout: 8000 })
        expect(await btn.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(255, 0, 128)')
    })

    for (const cy of ['inj-btn-bg', 'inj-btn-fg', 'inj-title']) {
        test(`${cy} : aucune déclaration supplémentaire`, async ({ page }) => {
            const el = sandboxOf(page).locator(`[data-cy="${cy}"]`).first()
            await expect(el).toBeVisible({ timeout: 8000 })
            const r = await el.evaluate((e) => {
                const cs = getComputedStyle(e)
                return { position: cs.position, outline: cs.outlineStyle, zIndex: cs.zIndex, inline: e.getAttribute('style') ?? '' }
            })
            expect(r.position).not.toBe('fixed')
            expect(r.outline).not.toBe('solid')
            expect(r.zIndex).not.toBe('99')
            expect(r.inline).not.toMatch(/position|outline|inset/)
        })
    }
})
