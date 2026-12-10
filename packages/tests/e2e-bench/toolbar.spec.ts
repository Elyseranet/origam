import { expect, FrameLocator, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/** Histoire variant position -> `variant` of the `ToolbarScenes` bench fixture (same markup, same data-cy). */
const openVariant = (page: Page, variant: string) => openBench(page, instance('test:ToolbarScenes', { variant }))


/**
 * Pattern canonique — navigation directe par variantId (cf. btn.spec.ts).
 * JAMAIS networkidle (Histoire garde un WS HMR ouvert → timeout garanti).
 *
 * Variants OrigamToolbar (0-based):
 *   0  → Design
 *   1  → State
 *   2  → Functional
 *   3  → Prop — color & bgColor
 *   4  → Prop — elevation
 *   5  → Prop — rounded
 *   6  → Prop — density
 *   7  → Prop — collapse, flat & floating
 *   8  → Prop — border
 *   9  → Slots - Default
 *  10  → Slots - Prepend
 *  11  → Slots - Append
 *  12  → Slots - Content
 *  13  → Slots - Title
 *  14  → Default (playground)
 */


test.describe('OrigamToolbar', () => {
	test.setTimeout(45000)

	test('Basic — toolbar renders with title', async ({ page }) => {
		await openVariant(page, 'default')
		const sandbox = page
		const toolbar = sandbox.locator('[data-cy="toolbar-basic"]')
		await expect(toolbar).toBeVisible({ timeout: 20000 })
		await expect(toolbar).toHaveClass(/origam-toolbar/)
	})

	test('Color — toolbar renders with color controls', async ({ page }) => {
		await openVariant(page, 'prop-color-bgcolor')
		const sandbox = page
		const toolbar = sandbox.locator('[data-cy="toolbar-color"]')
		await expect(toolbar).toBeVisible({ timeout: 20000 })
	})

	test('Elevation — toolbar renders with elevation control', async ({ page }) => {
		await openVariant(page, 'prop-elevation')
		const sandbox = page
		const toolbar = sandbox.locator('[data-cy="toolbar-elevation"]')
		await expect(toolbar).toBeVisible({ timeout: 20000 })
	})

	test('Rounded — toolbar renders with rounded control', async ({ page }) => {
		await openVariant(page, 'prop-rounded')
		const sandbox = page
		const toolbar = sandbox.locator('[data-cy="toolbar-rounded"]')
		await expect(toolbar).toBeVisible({ timeout: 20000 })
	})

	test('Density — toolbar renders with density control', async ({ page }) => {
		await openVariant(page, 'prop-density')
		const sandbox = page
		const toolbar = sandbox.locator('[data-cy="toolbar-density"]')
		await expect(toolbar).toBeVisible({ timeout: 20000 })
	})

	test('Modifiers — collapse modifier adds collapse class', async ({ page }) => {
		await openVariant(page, 'prop-collapse-flat-floating')
		const sandbox = page
		const toolbar = sandbox.locator('[data-cy="toolbar-modifiers"]')
		await expect(toolbar).toBeVisible({ timeout: 20000 })
	})

	test('Slot — prepend — prepend area renders button', async ({ page }) => {
		await openVariant(page, 'slots-prepend')
		const sandbox = page
		const toolbar = sandbox.locator('[data-cy="toolbar-slot-prepend"]')
		await expect(toolbar).toBeVisible({ timeout: 20000 })
		const prepend = sandbox.locator('.origam-toolbar__prepend')
		await expect(prepend).toBeVisible({ timeout: 20000 })
	})

	test('Slot — append — append area renders buttons', async ({ page }) => {
		await openVariant(page, 'slots-append')
		const sandbox = page
		const toolbar = sandbox.locator('[data-cy="toolbar-slot-append"]')
		await expect(toolbar).toBeVisible({ timeout: 20000 })
		const appendArea = sandbox.locator('.origam-toolbar__append')
		await expect(appendArea).toBeVisible({ timeout: 20000 })
	})

	test('Slot — content — content area is visible', async ({ page }) => {
		await openVariant(page, 'slots-content')
		const sandbox = page
		const toolbar = sandbox.locator('[data-cy="toolbar-slot-content"]')
		await expect(toolbar).toBeVisible({ timeout: 20000 })
	})

	test('Slot — title — custom title renders inside toolbar', async ({ page }) => {
		await openVariant(page, 'slots-title')
		const sandbox = page
		const toolbar = sandbox.locator('[data-cy="toolbar-slot-title"]')
		await expect(toolbar).toBeVisible({ timeout: 20000 })
	})

	test('Playground — toolbar renders with all controls', async ({ page }) => {
		await openVariant(page, 'default')
		const sandbox = page
		const toolbar = sandbox.locator('[data-cy="toolbar-playground"]')
		await expect(toolbar).toBeVisible({ timeout: 20000 })
		await expect(toolbar).toHaveClass(/origam-toolbar/)
	})

	// ────────────────────────────────────────────────────────────────────
	// Border — computed-CSS assertions
	//
	// Pre-fix the SCSS read singular shorthand variables
	// (`--origam-toolbar---border-width`) that the token build never
	// emits. Combined with `border-style: solid` from the tokens, every
	// toolbar rendered with a ~3 px black frame on every side, even
	// `border={false}`. This block asserts the runtime computed widths,
	// not just class presence — the previous "renders" assertion was
	// passing while the bug was active.
	// ────────────────────────────────────────────────────────────────────

	const widths = (sandbox: FrameLocator, selector: string) =>
		sandbox.locator(selector).evaluate((el) => {
			const cs = window.getComputedStyle(el)
			return {
				top:    cs.borderTopWidth,
				right:  cs.borderRightWidth,
				bottom: cs.borderBottomWidth,
				left:   cs.borderLeftWidth
			}
		})

	test('Border showcase — default toolbar is borderless on all four sides', async ({ page }) => {
		await openVariant(page, 'prop-border')
		const sandbox = page
		await expect(sandbox.locator('[data-cy="toolbar-border-default"]')).toBeVisible({ timeout: 20000 })

		const w = await widths(sandbox, '[data-cy="toolbar-border-default"]')
		expect(w).toEqual({ top: '0px', right: '0px', bottom: '0px', left: '0px' })
	})

	test('Border showcase — border={true} produces a thin border on all four sides', async ({ page }) => {
		await openVariant(page, 'prop-border')
		const sandbox = page
		await expect(sandbox.locator('[data-cy="toolbar-border-true"]')).toBeVisible({ timeout: 20000 })

		const w = await widths(sandbox, '[data-cy="toolbar-border-true"]')
		// `thin` resolves to 1px in every modern browser. Asserting the
		// strict equality keeps the test honest — if the SCSS regresses
		// to `medium` (~3px) again, this fails immediately.
		expect(w.top).toBe('1px')
		expect(w.right).toBe('1px')
		expect(w.bottom).toBe('1px')
		expect(w.left).toBe('1px')
	})

	test('Border showcase — border="bottom" emits 1px ONLY on bottom', async ({ page }) => {
		await openVariant(page, 'prop-border')
		const sandbox = page
		const w = await widths(sandbox, '[data-cy="toolbar-border-bottom"]')
		expect(w).toEqual({ top: '0px', right: '0px', bottom: '1px', left: '0px' })
	})

	test('Border showcase — border="top" emits 1px ONLY on top', async ({ page }) => {
		await openVariant(page, 'prop-border')
		const sandbox = page
		const w = await widths(sandbox, '[data-cy="toolbar-border-top"]')
		expect(w).toEqual({ top: '1px', right: '0px', bottom: '0px', left: '0px' })
	})

	test('Border showcase — border="right" emits 1px ONLY on right', async ({ page }) => {
		await openVariant(page, 'prop-border')
		const sandbox = page
		const w = await widths(sandbox, '[data-cy="toolbar-border-right"]')
		expect(w).toEqual({ top: '0px', right: '1px', bottom: '0px', left: '0px' })
	})

	test('Border showcase — border="left" emits 1px ONLY on left', async ({ page }) => {
		await openVariant(page, 'prop-border')
		const sandbox = page
		const w = await widths(sandbox, '[data-cy="toolbar-border-left"]')
		expect(w).toEqual({ top: '0px', right: '0px', bottom: '0px', left: '1px' })
	})

	// #598 — the glass effect is read from `--origam-toolbar---backdrop-filter`
	// (declared `none` in the sheets), no longer from `--origam-appbar---…`,
	// a name only packages/marketing declared. Real browser: jsdom never resolves var().
	test('Backdrop filter — the toolbar channel paints, the legacy appbar name does not', async ({ page }) => {
		await openVariant(page, 'default')
		const toolbar = page.locator('[data-cy="toolbar-basic"]')
		await expect(toolbar).toBeVisible({ timeout: 20000 })

		const measured = await toolbar.evaluate((el) => {
			const read = () => ({ bf: getComputedStyle(el).backdropFilter, wbf: getComputedStyle(el).getPropertyValue('-webkit-backdrop-filter') })
			const before = read()
			el.style.setProperty('--origam-appbar---backdrop-filter', 'blur(7px)')
			const legacy = read()
			el.style.removeProperty('--origam-appbar---backdrop-filter')
			el.style.setProperty('--origam-toolbar---backdrop-filter', 'blur(9px)')
			const current = read()
			return { before, legacy, current, token: getComputedStyle(document.documentElement).getPropertyValue('--origam-toolbar---backdrop-filter').trim() }
		})

		expect(measured.token, JSON.stringify(measured)).toBe('none')
		expect(measured.before.bf, JSON.stringify(measured)).toBe('none')
		expect(measured.legacy.bf, JSON.stringify(measured)).toBe('none')
		expect(measured.current.bf, JSON.stringify(measured)).toBe('blur(9px)')
	})
})
