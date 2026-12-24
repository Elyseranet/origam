import { chromium, expect, test, type Page } from '@playwright/test'
import { hst, openFixture } from './_support/fixture'

/** Review of #2050-#2059: focus trap, focus return, teardown, scroll lock. */
const open = (page: Page, scenario: string, props: Record<string, unknown> = {}) => openFixture(page, 'A11yReview', { scenario, ...props })
const cy = (page: Page, id: string) => page.locator(`[data-cy="${id}"]`)
const dialog = (page: Page) => page.getByRole('dialog')
const inDialog = (page: Page) => page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'))
const locked = (page: Page) => page.evaluate(() => document.documentElement.style.overflow === 'hidden')
const press = async (page: Page, key: string) => {
    await page.keyboard.press(key)
    await page.waitForTimeout(150)
}
const kbOpen = async (page: Page, key = 'Enter') => {
    await cy(page, 'trigger').focus()
    await page.keyboard.press(key)
    await page.waitForTimeout(600)
}

test.describe('Fractional device scale (#2051, #2052)', () => {
    for (const scale of ['1.1', '1.25']) {
        test(`x${scale} : OrigamDialog still takes the focus, traps it and locks the page`, async ({ baseURL }) => {
            // Full Chromium: the headless shell rounds the layout viewport and never shows the 0.36px gap.
            const browser = await chromium.launch({ channel: 'chromium', args: [`--force-device-scale-factor=${scale}`, '--window-size=1280,720'] })
            const page = await browser.newPage({ baseURL, viewport: null, deviceScaleFactor: undefined })
            try {
                await open(page, 'trap')
                await kbOpen(page)
                await expect.poll(() => inDialog(page)).toBe(true)
                expect(await locked(page)).toBe(true)
                for (let i = 0; i < 4; i++) {
                    await press(page, 'Tab')
                    expect(await inDialog(page)).toBe(true)
                }
            } finally {
                await browser.close()
            }
        })
    }
})

test.describe('Focus trap (#2051)', () => {
    test('hidden elements and roving items do not let Tab out', async ({ page }) => {
        await open(page, 'trap')
        await kbOpen(page)
        for (const key of ['Tab', 'Tab', 'Tab', 'Tab', 'Tab', 'Shift+Tab', 'Shift+Tab', 'Shift+Tab', 'Shift+Tab']) {
            await press(page, key)
            expect(await inDialog(page), key).toBe(true)
        }
    })

    test('a popup of the dialog stays usable, and tabbing off it comes back', async ({ page }) => {
        await open(page, 'popup')
        await kbOpen(page)
        await cy(page, 'popup-trigger').focus()
        await press(page, 'Enter')
        await expect(cy(page, 'pop1')).toBeVisible()
        await cy(page, 'pop1').focus()
        await press(page, 'Tab')
        await expect(cy(page, 'pop2')).toBeFocused()
        await press(page, 'Tab')
        await page.waitForTimeout(300)
        expect(await inDialog(page)).toBe(true)

        await cy(page, 'popup-trigger').focus()
        for (let i = 0; i < 3; i++) {
            await press(page, 'Tab')
            expect(await inDialog(page)).toBe(true)
        }
    })
})

test.describe('Menu without menuitem (#2056)', () => {
    for (const [key, expected] of [['ArrowDown', 'pop1'], ['ArrowUp', 'pop2']]) {
        test(`${key} enters a menu made of buttons`, async ({ page }) => {
            await open(page, 'menu-buttons')
            await kbOpen(page, key)
            await expect(cy(page, expected)).toBeFocused()
        })
    }
})

test.describe('Focus return (#2051)', () => {
    test('closing does not take back a focus that left the dialog', async ({ page }) => {
        await open(page, 'close-elsewhere')
        await kbOpen(page)
        await cy(page, 'after').click()
        await page.waitForTimeout(400)
        await expect(dialog(page)).toBeHidden()
        await expect(cy(page, 'after')).toBeFocused()
    })

    for (const scenario of ['from-menu', 'from-palette']) {
        test(`${scenario} : no activator, the focus goes back to what opened the opener`, async ({ page }) => {
            await open(page, scenario)
            await kbOpen(page)
            if (scenario === 'from-menu') {
                await press(page, 'ArrowDown')
                await expect(page.getByRole('menuitem')).toBeFocused()
            }
            await press(page, 'Enter')
            await expect(dialog(page).filter({ hasText: 'From' })).toBeVisible()
            await page.waitForTimeout(600)
            expect(await inDialog(page)).toBe(true)
            await press(page, 'Escape')
            await expect(cy(page, 'trigger')).toBeFocused()
        })
    }
})

test.describe('Unmounted or kept alive while open', () => {
    for (const kind of ['dialog', 'drawer', 'palette']) {
        test(`${kind} removed while open gives the focus back`, async ({ page }) => {
            await open(page, 'unmount', { kind })
            await kbOpen(page)
            if (kind !== 'palette') await cy(page, 'in1').focus()
            await press(page, 'Enter')
            await expect(cy(page, 'trigger')).toBeFocused()
            expect(await locked(page)).toBe(false)
        })

        test(`${kind} deactivated by KeepAlive releases the page, then takes it back`, async ({ page }) => {
            await open(page, 'keepalive', { kind, shown: true })
            await expect.poll(() => locked(page)).toBe(true)
            await hst(page, 'shown', false)
            await expect.poll(() => locked(page)).toBe(false)
            await cy(page, 'before').focus()
            await press(page, 'Tab')
            await expect(cy(page, 'after')).toBeFocused()
            await page.mouse.move(5, 5)
            await page.mouse.wheel(0, 200)
            await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0)
            await hst(page, 'shown', true)
            await expect.poll(() => locked(page)).toBe(true)
            await page.waitForTimeout(600)
            await press(page, 'Tab')
            expect(await inDialog(page)).toBe(true)
        })
    }
})

test.describe('Inner scroller shared by two overlays (#2052)', () => {
    test('closing the first keeps it locked for the second', async ({ page }) => {
        await open(page, 'inner-scroller', { first: false, second: false })
        const overflow = () => cy(page, 'scroller').evaluate(el => getComputedStyle(el).overflowY)
        await hst(page, 'first', true)
        await expect.poll(overflow).toBe('hidden')
        await hst(page, 'second', true)
        await page.waitForTimeout(400)
        await hst(page, 'first', false)
        await page.waitForTimeout(600)
        expect(await overflow()).toBe('hidden')
        await hst(page, 'second', false)
        await expect.poll(overflow).toBe('auto')
    })
})
