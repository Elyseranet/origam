import { expect, test } from '@playwright/test'
import { openBench, setProps } from './_support/bench'
import { loadScenes } from './_support/scenes'

/**
 * Migrated from `e2e/bracket-competitor-contrast.spec.ts` (Histoire, #1727 L7a).
 * The "Is Loser" control click becomes `setProps` on the mounted instance.
 *
 * OrigamBracketCompetitor — #513 regression: `__seed`, `--loser`, `--tbd`
 * and `--forfeit .__name` used to de-emphasise their text via `opacity` on
 * top of `currentColor`. Contrast is a property of the COMPOSITED color,
 * not the declared one. The fix drops `opacity` and paints a fixed, pre-vetted
 * neutral (`--origam-color__text---secondary`).
 */
const scene = loadScenes('bracket-competitor-contrast')
const KEY = 'OrigamBracketCompetitor::Default'

test.describe('OrigamBracketCompetitor — #513 contrast regression', () => {
    test('seed number renders at opacity 1 with the compliant secondary text color', async ({ page }) => {
        await openBench(page, scene(KEY))

        const seed = page.locator('.origam-bracket-competitor__seed').first()
        await expect(seed).toBeVisible({ timeout: 5000 })

        const { opacity, color } = await seed.evaluate((node) => {
            const cs = getComputedStyle(node)
            return { opacity: cs.opacity, color: cs.color }
        })

        expect(opacity).toBe('1')
        // --origam-color__text---secondary (neutral.600) = #525252 = rgb(82, 82, 82)
        expect(color).toBe('rgb(82, 82, 82)')
    })

    test('loser row renders its name at opacity 1 (no compounding on top of the chosen intent color)', async ({ page }) => {
        await openBench(page, scene(KEY))

        // Histoire: the "Is Loser" checkbox of the Default Variant.
        await setProps(page, 'OrigamBracketCompetitor-1', { isLoser: true })
        await expect(page.locator('.origam-bracket-competitor--loser')).toHaveCount(1)

        const name = page.locator('.origam-bracket-competitor__name').first()
        const opacity = await name.evaluate((node) => getComputedStyle(node).opacity)

        expect(opacity).toBe('1')
    })
})
