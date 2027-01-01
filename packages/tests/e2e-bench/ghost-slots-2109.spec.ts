import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

// #2109 — typed slots now rendered: real layout and real SVG text.
test.describe('Ghost slots (#2109)', () => {
    test('OtpInputField renders field, message, messages and details', async ({ page }) => {
        await openBench(page, instance('test:GhostSlots2109'))

        await expect(page.locator('[data-cy="mine-field"]')).toBeVisible()
        await expect(page.locator('[data-cy="mine-message"]')).toHaveText('hello')
        await expect(page.locator('[data-cy="mine-messages"]')).toHaveText('false')
        await expect(page.locator('[data-cy="mine-details"]')).toBeVisible()
    })

    for (const [name, text] of [['slice', 'Leads!'], ['node', 'Web!'], ['tile', 'Tech!']]) {
        test(`chart ${name} label slot paints inside the SVG`, async ({ page }) => {
            await openBench(page, instance('test:GhostSlots2109'))

            const label = page.locator(`[data-cy="mine-${name}"]`).first()
            await expect(label).toHaveText(text!)
            expect((await label.boundingBox())!.width).toBeGreaterThan(5)
        })
    }
})
