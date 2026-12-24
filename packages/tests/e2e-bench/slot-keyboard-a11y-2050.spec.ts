import { expect, test } from '@playwright/test'
import { openFixture } from './_support/fixture'

/** #2050 — a key received by a button rendered in a slot belongs to that button. */
test.describe('Boutons de slot au clavier (#2050)', () => {
    for (const [cy, expected] of [['card-append', 'append;append;'], ['card-prepend', 'prepend;prepend;'], ['field-append', 'field;field;']]) {
        test(`${cy} : Entree et Espace activent le bouton`, async ({ page }) => {
            await openFixture(page, 'A11ySlotKeys')
            await page.locator(`[data-cy="${cy}"]`).focus()
            await page.keyboard.press('Enter')
            await page.keyboard.press('Space')
            await expect(page.locator('[data-cy="log"]')).toHaveText(expected)
        })
    }

    for (const key of ['Enter', 'Space']) {
        test(`bouton de fermeture du Dialog : ${key} ferme`, async ({ page }) => {
            await openFixture(page, 'A11ySlotKeys')
            await page.locator('[data-cy="trigger"]').click()
            const dialog = page.locator('[role="dialog"]')
            await expect(dialog).toBeVisible()
            await dialog.getByRole('button', { name: 'Close' }).focus()
            await page.keyboard.press(key)
            await expect(dialog).toBeHidden()
        })
    }
})
