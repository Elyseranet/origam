import { expect, test } from '@playwright/test'

/**
 * #1727 lot L0, G5 — five of the eight story targets absent from the catalogue
 * are `INTERNAL_COMPONENTS` (#1249): they exist as SFCs but are not part of the
 * public surface, so the bench refuses them like the public playground does.
 * (ColorGradient, Item and Utilities have no SFC at all — see
 * `TU/playground/bench-scene.util.spec.ts`.)
 */
const INTERNAL = ['OrigamListGroupActivator', 'OrigamVirtualScrollItem', 'OrigamDataTableGroupHeaderRow', 'OrigamDataTableHeadersCellMobile', 'OrigamListChildren']

test.describe('bench — catalogue scope (G5)', () => {
    for (const name of INTERNAL) {
        test(`${name} is not mountable`, async ({ page }) => {
            await page.goto(`/?bench=1&component=${name}`, { waitUntil: 'domcontentloaded' })

            await expect(page.locator('html')).toHaveAttribute('data-playground-error', 'unknown_component')
        })
    }
})
