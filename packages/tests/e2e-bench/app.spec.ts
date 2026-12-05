import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/** Histoire variant position -> `variant` of the `AppScenes` bench fixture (same markup, same data-cy). */
const openVariant = (page: Page, variant: string) => openBench(page, instance('test:AppScenes', { variant }))


/**
 * Pattern canonique — navigation directe par variantId (cf. btn.spec.ts).
 * JAMAIS networkidle (Histoire garde un WS HMR ouvert → timeout garanti).
 *
 * Variants OrigamApp (0-based) :
 *   0  → Design
 *   1  → Functional
 *   2  → Prop — fullHeight
 *   3  → Prop — drawer (with Drawer child)
 *   4  → Prop — app-bar + drawer (layout order)
 *   5  → Slots - Default
 *   6  → Default (playground)
 *
 * ⚠️  Cette table décale dès qu'un <Variant> est inséré dans la story :
 * `variantId` vaut `<storyId>-<index>` et l'index est la POSITION dans le
 * fichier. Elle est vérifiée par `node e2e/_support/audit-variant-pins.mjs`.
 */



test.describe('OrigamApp', () => {
	test.setTimeout(45000)

	test('Default — app shell renders with toolbar and main', async ({ page }) => {
		await openVariant(page, 'default')

		const sandbox = page
		const app = sandbox.locator('[data-cy="app-playground"]')
		await expect(app).toBeVisible({ timeout: 12000 })
		await expect(app).toHaveClass(/origam-app/)
	})

	test('Default — toolbar renders inside app', async ({ page }) => {
		await openVariant(page, 'default')

		const sandbox = page
		const toolbar = sandbox.locator('[data-cy="app-playground-toolbar"]')
		await expect(toolbar).toBeVisible({ timeout: 12000 })
	})

	test('Default — main area renders inside app', async ({ page }) => {
		await openVariant(page, 'default')

		const sandbox = page
		const main = sandbox.locator('[data-cy="app-playground-main"]')
		await expect(main).toBeVisible({ timeout: 12000 })
	})

	test('With Drawer — drawer toggle button renders', async ({ page }) => {
		await openVariant(page, 'prop-drawer-with-drawer-child')

		const sandbox = page
		const toggle = sandbox.locator('[data-cy="app-drawer-toggle"]')
		await expect(toggle).toBeVisible({ timeout: 12000 })
	})

	test('With Drawer — navigation drawer renders inside app', async ({ page }) => {
		await openVariant(page, 'prop-drawer-with-drawer-child')

		const sandbox = page
		const nav = sandbox.locator('[data-cy="app-drawer-nav"]')
		await expect(nav).toBeVisible({ timeout: 12000 })
	})

	test('Full height — app renders with fullHeight control', async ({ page }) => {
		await openVariant(page, 'prop-fullheight')

		const sandbox = page
		const app = sandbox.locator('[data-cy="app-fullheight"]')
		await expect(app).toBeVisible({ timeout: 12000 })
	})

	test('Slot — default — app renders with slot content', async ({ page }) => {
		await openVariant(page, 'slots-default')

		const sandbox = page
		const app = sandbox.locator('[data-cy="app-slot-default"]')
		await expect(app).toBeVisible({ timeout: 12000 })
	})

	test('Playground — app renders with playground controls', async ({ page }) => {
		await openVariant(page, 'default')

		const sandbox = page
		const app = sandbox.locator('[data-cy="app-playground"]')
		await expect(app).toBeVisible({ timeout: 12000 })
		await expect(app).toHaveClass(/origam-app/)
	})
})
