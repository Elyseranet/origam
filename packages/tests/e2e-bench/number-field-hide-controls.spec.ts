import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * #1327 — with `hideControls` no empty `.origam-field__prepend-inner` column is rendered,
 * so the text starts where a plain text-field's does. Functional variant (index 1).
 */
// scene = Variant 1 (Functional) of `OrigamNumberField.story.vue`
const SCENE = instance('OrigamNumberField', { label: 'Quantity', min: 0, max: 100, step: 1, precision: 0, clamp: true })

test.describe('OrigamNumberField — hideControls (#1327)', () => {
    test.setTimeout(45000)

    test('no prepend-inner zone once controls are hidden', async ({ page }) => {
        const sandbox = await openBench(page, SCENE)
        const root = sandbox.locator('.origam-number-field').first()
        await expect(root).toBeVisible({ timeout: 12000 })

        const measure = () => root.evaluate((el) => {
            return {
                zones: el.querySelectorAll('.origam-field__prepend-inner').length
            }
        })

        // controls live in prepend-inner only with `split` (#1449)
        await setProps(page, 'OrigamNumberField', { split: true })
        await expect.poll(async () => (await measure()).zones, { timeout: 8000 }).toBe(1)
        const withControls = await measure()
        await setProps(page, 'OrigamNumberField', { hideControls: true })
        await expect.poll(async () => (await measure()).zones, { timeout: 8000 }).toBe(0)
        expect(withControls.zones).toBe(1)
    })
})
