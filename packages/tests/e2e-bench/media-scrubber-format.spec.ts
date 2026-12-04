import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * #1727 lot L0, G4 — a FUNCTION-ONLY prop through a bench test component.
 * Migrated from `e2e/media-scrubber.spec.ts` ("renders the formatter output on
 * hover", Variant `Design`): `formatHoverTooltip` only takes a function, so
 * `test:MediaScrubberFormat` supplies `value => Math.round(value) + '%'`.
 *
 * Stronger than the Histoire test: the hover sits at the middle of a 0-100
 * range, so the formatter output must be exactly `50%`.
 */
test.describe('OrigamMediaScrubber — formatHoverTooltip function prop (G4)', () => {
    test('renders the formatter output on hover', async ({ page }) => {
        await openBench(page, instance('test:MediaScrubberFormat', { modelValue: 30, min: 0, max: 100, 'aria-label': 'Timeline', style: 'width: 400px', 'data-cy': 'scrubber' }, { id: 'scrubber' }))

        const host = page.locator('[data-cy="scrubber"]')
        await expect(host).toBeVisible()

        const box = await host.boundingBox()
        if (!box) throw new Error('Scrubber not measurable')
        await page.mouse.move(box.x + box.width * 0.5, box.y + box.height / 2)

        await expect(host.locator('.origam-media-scrubber__hover-tooltip').first()).toHaveText('50%')
    })
})
