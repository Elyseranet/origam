import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/*********************************************************
 * #2064 — `--origam-app-bar---*` act on AppBar, never on Toolbar
 ********************************************************/

const CASES: Array<[variable: string, value: string, property: string, expected: string]> = [
	['background-color', 'rgb(255, 0, 0)', 'background-color', 'rgb(255, 0, 0)'],
	['border-color', 'rgb(0, 255, 0)', 'border-top-color', 'rgb(0, 255, 0)'],
	['box-shadow', 'rgb(0, 0, 255) 0px 1px 2px 0px', 'box-shadow', 'rgb(0, 0, 255) 0px 1px 2px 0px'],
	['color', 'rgb(1, 2, 3)', 'color', 'rgb(1, 2, 3)'],
	['height', '80px', 'height', '80px'],
	['transition-duration', '3s', 'transition-duration', '3s'],
	['transition-easing', 'linear', 'transition-timing-function', 'linear'],
	['z-index', '77', 'z-index', '77']
]

const read = (page: Page, component: string, property: string) =>
	page.locator(component).first().evaluate((el, p) => getComputedStyle(el).getPropertyValue(p), property)

/** What a theme does: set the variable on every element the token sheets declare it on. */
const theme = (page: Page, variable: string, value: string) =>
	page.addStyleTag({ content: `html:root, html [data-theme] { --origam-app-bar---${variable}: ${value}; }` })

test.describe('OrigamAppBar — CSS variables', () => {
	for (const [variable, value, property, expected] of CASES) {
		test(`--origam-app-bar---${variable} paints the app bar and leaves a toolbar alone`, async ({ page }) => {
			await openBench(page, [instance('OrigamAppBar', { title: 'T' }), instance('OrigamToolbar', { title: 'T' })])
			const toolbar = '.origam-toolbar:not(.origam-app-bar)'
			const before = await read(page, toolbar, property)

			await theme(page, variable, value)

			await expect.poll(() => read(page, '.origam-app-bar', property)).toBe(expected)
			expect(await read(page, toolbar, property)).toBe(before)
		})
	}

	test('outside a layout, an app bar keeps the toolbar z-index', async ({ page }) => {
		await openBench(page, instance('test:AppBarOrphan'))
		const toolbar = await read(page, '.origam-toolbar:not(.origam-app-bar)', 'z-index')

		expect(toolbar).not.toBe('auto')
		expect(await read(page, '.origam-app-bar', 'z-index')).toBe(toolbar)

		await page.addStyleTag({ content: '.origam-app-bar.consumer-bar { z-index: 1234; }' })
		await page.locator('.origam-app-bar').evaluate(el => el.classList.add('consumer-bar'))
		expect(await read(page, '.origam-app-bar', 'z-index'), 'a consumer class still wins').toBe('1234')
	})

	test('outside a layout, --origam-app-bar---z-index acts', async ({ page }) => {
		await openBench(page, instance('test:AppBarOrphan'))
		await theme(page, 'z-index', '77')

		await expect.poll(() => read(page, '.origam-app-bar', 'z-index')).toBe('77')
	})

	test('a toolbar nested in an app bar does not take its variables', async ({ page }) => {
		await openBench(page, instance('OrigamAppBar', { title: 'T' }))
		await theme(page, 'background-color', 'rgb(255, 0, 0)')
		// the toolbar default rule is unscoped, so a bare element is painted by it
		await page.locator('.origam-app-bar').evaluate(el => el.insertAdjacentHTML('beforeend', '<div class="origam-toolbar" data-cy="nested"></div>'))

		expect(await read(page, '[data-cy="nested"]', 'background-color')).not.toBe('rgb(255, 0, 0)')
	})

	test('compact and flat keep the last word on height and shadow', async ({ page }) => {
		await openBench(page, instance('OrigamAppBar', { title: 'T', density: 'compact', flat: true }))
		const height = await read(page, '.origam-app-bar', 'height')
		const shadow = await read(page, '.origam-app-bar', 'box-shadow')

		await theme(page, 'height', '80px')
		await theme(page, 'box-shadow', 'rgb(0, 0, 255) 0px 1px 2px 0px')

		expect(await read(page, '.origam-app-bar', 'height')).toBe(height)
		expect(await read(page, '.origam-app-bar', 'box-shadow')).toBe(shadow)
	})
})
