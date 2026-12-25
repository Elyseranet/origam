import { expect, test, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/*********************************************************
 * #2065 — the layout reserves the height the app bar really has
 ********************************************************/

const open = (page: Page, props: Record<string, unknown> = {}) =>
	openBench(page, [instance('OrigamAppBar', { title: 'T', ...props }), instance('OrigamMain')])

const reserved = (page: Page, side: 'top' | 'bottom' = 'top') =>
	page.locator('.origam-main').evaluate((el, s) => getComputedStyle(el).getPropertyValue(`padding-${s}`), side)

const barHeight = (page: Page) => page.locator('.origam-app-bar').evaluate(el => `${(el as HTMLElement).offsetHeight}px`)

const theme = (page: Page, variable: string, value: string) =>
	page.addStyleTag({ content: `html:root, html [data-theme] { ${variable}: ${value}; }` })

const expectReserved = async (page: Page, height: string, side: 'top' | 'bottom' = 'top') => {
	await expect.poll(() => barHeight(page)).toBe(height)
	await expect.poll(() => reserved(page, side)).toBe(height)
}

test.describe('OrigamAppBar — height reserved by the layout', () => {
	test('default bar: 56px', async ({ page }) => {
		await open(page)
		await expectReserved(page, '56px')
	})

	for (const variable of ['--origam-toolbar---height', '--origam-app-bar---height']) {
		test(`a theme setting ${variable} moves the content`, async ({ page }) => {
			await open(page)
			await theme(page, variable, '80px')
			await expectReserved(page, '80px')
		})
	}

	test('bottom bar', async ({ page }) => {
		await open(page, { location: 'bottom' })
		await theme(page, '--origam-app-bar---height', '80px')
		await expectReserved(page, '80px', 'bottom')
	})

	test('density compact reserves the compact height, also when it changes live', async ({ page }) => {
		await open(page, { density: 'compact' })
		await expectReserved(page, '40px')
		await setProps(page, 'OrigamAppBar', { density: 'default' })
		await expectReserved(page, '56px')
	})

	test('a bar sized by its content (height: auto) reserves that size', async ({ page }) => {
		await open(page)
		await theme(page, '--origam-app-bar---height', 'auto')
		await page.locator('.origam-app-bar').evaluate(el => el.insertAdjacentHTML('beforeend', '<div style="height: 48px"></div>'))
		const height = await barHeight(page)

		expect(height).not.toBe('56px')
		await expectReserved(page, height)
	})

	test('the height prop wins over a theme', async ({ page }) => {
		await open(page, { height: 100 })
		await theme(page, '--origam-app-bar---height', '80px')
		await expectReserved(page, '100px')
	})

	test('hide inverted still reserves nothing', async ({ page }) => {
		await open(page, { scrollBehavior: 'hide inverted' })
		await theme(page, '--origam-app-bar---height', '80px')
		await expect.poll(() => barHeight(page)).toBe('80px')
		await expect.poll(() => reserved(page)).toBe('0px')
	})
})
