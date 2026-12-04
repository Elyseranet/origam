import { expect, test } from '@playwright/test'
import { openFixture } from './_support/fixture'


test.describe('OrigamContextualMenu', () => {
	test('Default — right-click zone renders', async ({ page }) => {
		const sandbox = await openFixture(page, 'ContextualMenuPropItemsRightClickAZone')
		const zone = sandbox.locator('[data-cy="contextual-menu-default-zone"]')
		await expect(zone).toBeVisible({ timeout: 5000 })
	})

	test('Default — right-click opens contextual menu', async ({ page }) => {
		const sandbox = await openFixture(page, 'ContextualMenuPropItemsRightClickAZone')
		const zone = sandbox.locator('[data-cy="contextual-menu-default-zone"]')
		await expect(zone).toBeVisible({ timeout: 5000 })

		await zone.click({ button: 'right' })
		await page.waitForTimeout(500)

		const menu = sandbox.locator('.origam-menu')
		await expect(menu).toBeVisible({ timeout: 5000 })
	})

	test('With title — right-click zone renders', async ({ page }) => {
		const sandbox = await openFixture(page, 'ContextualMenuPropTitle')
		const zone = sandbox.locator('[data-cy="contextual-menu-title-zone"]')
		await expect(zone).toBeVisible({ timeout: 5000 })
	})

	test('Rich items (icons) — right-click zone renders', async ({ page }) => {
		const sandbox = await openFixture(page, 'ContextualMenuPropItemsWithIcons')
		const zone = sandbox.locator('[data-cy="contextual-menu-icons-zone"]')
		await expect(zone).toBeVisible({ timeout: 5000 })
	})

	test('Slot — default — right-click zone renders for custom content', async ({ page }) => {
		const sandbox = await openFixture(page, 'ContextualMenuSlotsDefault')
		const zone = sandbox.locator('[data-cy="contextual-menu-slot-zone"]')
		await expect(zone).toBeVisible({ timeout: 5000 })
	})

	test('Emit — update:modelValue — right-click zone renders', async ({ page }) => {
		const sandbox = await openFixture(page, 'ContextualMenuEventsUpdateModelValue')
		const zone = sandbox.locator('[data-cy="contextual-menu-emit-zone"]')
		await expect(zone).toBeVisible({ timeout: 5000 })
	})

	test('Playground — right-click zone renders', async ({ page }) => {
		const sandbox = await openFixture(page, 'ContextualMenuDefault')
		const zone = sandbox.locator('[data-cy="contextual-menu-playground-zone"]')
		await expect(zone).toBeVisible({ timeout: 5000 })
	})
})
