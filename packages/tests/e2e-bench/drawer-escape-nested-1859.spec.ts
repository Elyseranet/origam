import { expect, test } from '@playwright/test'
import { openFixture } from './_support/fixture'

/** #1859 — Echap dans un select ouvert d'un tiroir modal : ferme le menu, pas le tiroir. */
test.describe('Drawer — Echap avec select ouvert (#1859)', () => {
	test.setTimeout(60000)

	test('un Echap ferme le menu du select, le second ferme le tiroir', async ({ page }) => {
		const sb = await openFixture(page, 'DrawerNestedSelectEscape')
		await sb.locator('button[aria-label="Toggle"]').click({ timeout: 12000 })
		const drawer = sb.locator('.origam-drawer--temporary')
		await expect(drawer).toBeVisible({ timeout: 12000 })
		await page.waitForTimeout(400)
		await sb.locator('[data-cy="drawer-select"]').click()
		const listbox = sb.locator('[role="listbox"]')
		await expect(listbox).toBeVisible({ timeout: 12000 })
		await page.waitForTimeout(300)
		await page.keyboard.press('Escape')
		await expect(listbox).toHaveCount(0, { timeout: 5000 })
		await page.waitForTimeout(800)
		await expect(drawer).toBeVisible()
		await page.keyboard.press('Escape')
		await expect(drawer).toHaveCount(0, { timeout: 5000 })
	})
})
