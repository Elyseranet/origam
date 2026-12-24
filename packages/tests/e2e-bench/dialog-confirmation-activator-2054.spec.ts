import { expect, test } from '@playwright/test'
import { openFixture } from './_support/fixture'

/** #2054 — the activator opens the confirmation with no extra prop, over a scrim, like OrigamDialog. */
test.describe('OrigamDialogConfirmation — activateur (#2054)', () => {
    for (const key of ['click', 'Enter', 'Space']) {
        test(`${key} ouvre la confirmation`, async ({ page }) => {
            await openFixture(page, 'A11yConfirmation')
            const trigger = page.locator('[data-cy="trigger"]')
            if (key === 'click') await trigger.click()
            else {
                await trigger.focus()
                await page.keyboard.press(key)
            }
            await expect(page.locator('[role="dialog"]')).toBeVisible()
            await expect(trigger).toHaveAttribute('aria-expanded', 'true')
            await expect(page.locator('.origam-scrim')).toBeVisible()
        })
    }
})
