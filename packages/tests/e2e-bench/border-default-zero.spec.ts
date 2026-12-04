import { expect, test } from '@playwright/test'
import { openBench } from './_support/bench'
import { loadScenes } from './_support/scenes'

/**
 * Migrated from `e2e/border-default-zero.spec.ts` (Histoire, #1727 L6). Bodies unchanged;
 * `open(page, '/stories/story/…', 'Default')` + `frameLocator(__sandbox)` became
 * `openBench(page, scene('<Story>::Default'))`. Same frame: the bench boots with `origamTheme`
 * exactly as `histoire.setup.ts` did, which is what gives Sheet its 1px border (#360).
 */
const scene = loadScenes('border-default-zero')

test('Alert: default has 0 border on every side', async ({ page }) => {
    const sandbox = await openBench(page, scene('OrigamAlert::Default'))
    const alert = sandbox.locator('.origam-alert').first()
    await expect(alert).toBeVisible({ timeout: 10000 })
    const w = await alert.evaluate(el => {
        const cs = getComputedStyle(el)
        return [cs.borderTopWidth, cs.borderRightWidth, cs.borderBottomWidth, cs.borderLeftWidth].map(parseFloat)
    })
    for (const px of w) expect(px).toBe(0)
})

test('Sheet: default has a 1px thin border on every side (origam baseline theme)', async ({ page }) => {
    const sandbox = await openBench(page, scene('OrigamSheet::Default'))
    const sheet = sandbox.locator('.origam-sheet').first()
    await expect(sheet).toBeVisible({ timeout: 10000 })
    const w = await sheet.evaluate(el => {
        const cs = getComputedStyle(el)
        return [cs.borderTopWidth, cs.borderRightWidth, cs.borderBottomWidth, cs.borderLeftWidth].map(parseFloat)
    })
    for (const px of w) expect(px).toBe(1)
})
