import { expect, test } from '@playwright/test'
import type { Locator } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * #1448 — toggling `hideControls` AFTER the first render must remove the empty
 * `.origam-field__prepend-inner` zone (no remount). #1449 — without `split` and
 * without `hideControls`, no empty controls `div` / prepend-inner zone is rendered.
 * Functional variant (index 1) of the NumberField story.
 */
// scene = Variant 1 (Functional) of `OrigamNumberField.story.vue`
const SCENE = instance('OrigamNumberField', { label: 'Quantity', min: 0, max: 100, step: 1, precision: 0, clamp: true })

const measure = (root: Locator) => root.evaluate((el) => ({
    prependZones: el.querySelectorAll('.origam-field__prepend-inner').length,
    prependedClass: el.querySelector('.origam-field')?.classList.contains('origam-field--prepended') ?? false,
    emptyControls: [...el.querySelectorAll('.origam-number-field__control')].filter((c) => c.children.length === 0).length,
    textLeft: Math.round((el.querySelector('input')?.getBoundingClientRect().left ?? 0) - el.getBoundingClientRect().left)
}))

test.describe('OrigamNumberField — controls zones (#1448 #1449)', () => {
    test.setTimeout(60000)

    test('hideControls toggled at runtime removes the prepend-inner zone (#1448)', async ({ page }) => {
        const sandbox = await openBench(page, SCENE)
        const root = sandbox.locator('.origam-number-field').first()
        await expect(root).toBeVisible({ timeout: 12000 })
        await setProps(page, 'OrigamNumberField', { split: true })
        await expect.poll(async () => (await measure(root)).prependZones, { timeout: 8000 }).toBe(1)
        await setProps(page, 'OrigamNumberField', { hideControls: true })
        await expect.poll(async () => (await measure(root)).prependZones, { timeout: 8000 }).toBe(0)
        expect((await measure(root)).prependedClass).toBe(false)
        await setProps(page, 'OrigamNumberField', { hideControls: false })
        await expect.poll(async () => (await measure(root)).prependZones, { timeout: 8000 }).toBe(1)
    })

    test('no empty controls div without split (#1449)', async ({ page }) => {
        const sandbox = await openBench(page, SCENE)
        const root = sandbox.locator('.origam-number-field').first()
        await expect(root).toBeVisible({ timeout: 12000 })
        const m = await measure(root)
        expect(m.emptyControls).toBe(0)
        expect(m.prependZones).toBe(0)
        // same start as with `hideControls` (16px, a plain field's padding) — was 12px with the empty zone
        expect(m.textLeft).toBe(16)
    })
})
