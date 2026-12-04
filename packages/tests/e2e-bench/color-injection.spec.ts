import { expect, test } from '@playwright/test'
import { openBench } from './_support/bench'
import { loadScenes } from './_support/scenes'

/**
 * Migrated from `e2e/color-injection.spec.ts` (Histoire, #1727 L6): the `Injection guard` Variant
 * of the ColorGradient story, as a scene (its 4 instances are Btn / Title, the component itself
 * is not mounted). Test bodies unchanged apart from the navigation.
 *
 * #1674 — a colour value must never produce more than one declaration.
 * Real browser: `getComputedStyle` is the verdict (jsdom cannot resolve this).
 */
const scene = loadScenes('color-injection')('OrigamColorGradient::Injection guard')

test.describe('isCssColor — injection de déclarations', () => {
    test.beforeEach(async ({ page }) => {
        await openBench(page, scene)
    })

    test('une couleur légitime peint toujours', async ({ page }) => {
        const btn = page.locator('[data-cy="inj-btn-legit"]').first()
        await expect(btn).toBeVisible({ timeout: 8000 })
        expect(await btn.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(255, 0, 128)')
    })

    for (const cy of ['inj-btn-bg', 'inj-btn-fg', 'inj-title']) {
        test(`${cy} : aucune déclaration supplémentaire`, async ({ page }) => {
            const el = page.locator(`[data-cy="${cy}"]`).first()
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
