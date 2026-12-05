import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * #1727 lot L0, G2 — a component whose root is a teleport, a fragment or a
 * transition cannot carry `data-playground-instance`, so the bench gives it a
 * hidden marker sibling. Before, `openBench` timed out on these with
 * `render_timeout`.
 */
const NO_ELEMENT_ROOT = ['OrigamFade', 'OrigamSlideX', 'OrigamTransition', 'OrigamDialog', 'OrigamMenu', 'OrigamOverlay', 'OrigamSnackbar', 'OrigamDefaultsProvider']

test.describe('bench — readiness of roots without an element (G2)', () => {
    for (const name of NO_ELEMENT_ROOT) {
        test(`${name} becomes ready, carrying exactly one instance marker`, async ({ page }) => {
            await openBench(page, instance(name, {}, { id: 'subject' }))

            await expect(page.locator('[data-playground-instance="subject"]')).toHaveCount(1)
        })
    }

    test('a component with an element root gets no marker', async ({ page }) => {
        await openBench(page, instance('OrigamBtn', {}, { id: 'subject', slotContent: 'Hi' }))

        await expect(page.locator('[data-playground-marker]')).toHaveCount(0)
        await expect(page.locator('.origam-btn[data-playground-instance="subject"]')).toHaveCount(1)
    })
})
