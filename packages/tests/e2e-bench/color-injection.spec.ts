import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * Migrated from `e2e/color-injection.spec.ts` (Histoire, #1727 L6): the `Injection guard` Variant
 * of the ColorGradient story, as a scene (its 4 instances are Btn / Title, the component itself
 * is not mounted). Test bodies unchanged apart from the navigation.
 *
 * #1674 — a colour value must never produce more than one declaration.
 * Real browser: `getComputedStyle` is the verdict (jsdom cannot resolve this).
 */
// Scene = Variant `Injection guard` of `OrigamColorGradient.story.vue`: four instances, one `data-cy` each.
const SCENE = [
    instance('OrigamBtn', { bgColor: '#ff0080', text: 'Legit hex', 'data-cy': 'inj-btn-legit' }, { id: 'legit' }),
    instance('OrigamBtn', { bgColor: '#ff0080; position: fixed; inset: 0; z-index: 99', text: 'Injected bg', 'data-cy': 'inj-btn-bg' }, { id: 'bg' }),
    instance('OrigamBtn', { color: '#ff0080; outline: 9px solid red', text: 'Injected fg', 'data-cy': 'inj-btn-fg' }, { id: 'fg' }),
    instance('OrigamTitle', { color: '#ff0080; position: fixed; inset: 0', text: 'Injected title', 'data-cy': 'inj-title' }, { id: 'title' })
]

test.describe('isCssColor — injection de déclarations', () => {
    test.beforeEach(async ({ page }) => {
        await openBench(page, SCENE)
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
