// #2086 — the list of items never wrapped: on a phone the end of the trail left the screen.
import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'

const TRAIL = ['Home', 'Features', 'Composables', 'useAccessibleCommand'].map((title, i) => ({ title, ...(i < 3 ? { href: `#${title}` } : {}) }))
const LONG = 'useAccessibleCommandWithAnExtremelyLongNameThatNoPhoneCanEverShow'

const open = (page: Page, props: Record<string, unknown> = {}) => openBench(page, instance('test:BreadcrumbWrap', { items: TRAIL, ...props }))

const measure = (page: Page) => page.locator('.origam-breadcrumb__items').evaluate((list) => {
    const box = list.getBoundingClientRect()
    const items = [...list.children].map((li) => {
        const { top, bottom, left, right } = li.getBoundingClientRect()
        const divider = li.querySelector('.origam-breadcrumb-divider')?.getBoundingClientRect()

        return { top, left, right, dividerInside: !divider || (divider.top >= top && divider.bottom <= bottom && divider.width > 0) }
    })

    return {
        overflow: list.scrollWidth - list.clientWidth,
        rows: new Set(items.map(({ top }) => Math.round(top))).size,
        inside: items.every(({ left, right }) => left >= box.left - 0.5 && right <= box.right + 0.5),
        dividers: items.every(({ dividerInside }) => dividerInside),
        height: box.height,
        items
    }
})

test.describe('OrigamBreadcrumb — wraps on a narrow screen (#2086)', () => {
    for (const dir of ['ltr', 'rtl']) {
        for (const divider of ['/', 'mdi:mdi-chevron-right']) {
            test(`350px, ${dir}, divider ${divider}: second row, nothing cut, each divider with its item`, async ({ page }) => {
                await open(page, { dir, divider })
                const { overflow, rows, inside, dividers, items } = await measure(page)

                expect({ overflow, rows, inside, dividers }).toEqual({ overflow: 0, rows: 2, inside: true, dividers: true })
                expect(dir === 'rtl' ? items[0].left > items[1].left : items[0].left < items[1].left).toBe(true)
            })
        }
    }

    test('one row when there is room', async ({ page }) => {
        await open(page, { width: 700 })
        const { overflow, rows, height } = await measure(page)

        expect({ overflow, rows }).toEqual({ overflow: 0, rows: 1 })
        expect(height).toBeLessThan(50)
    })

    for (const [name, items] of Object.entries({
        last: [TRAIL[0], { title: LONG }],
        middle: [TRAIL[0], { title: LONG, href: '#x', prependIcon: 'mdi-home' }, { title: 'End' }],
        only: [{ title: LONG }]
    })) {
        test(`one name longer than the screen (${name}) breaks, its divider does not`, async ({ page }) => {
            await open(page, { items, divider: '->' })
            const { overflow, inside, dividers } = await measure(page)
            const heights = await page.locator('.origam-breadcrumb-divider').evaluateAll((all) => all.map((el) => el.getBoundingClientRect().height))

            expect(new Set(heights).size).toBeLessThanOrEqual(1)

            expect({ overflow, inside, dividers }).toEqual({ overflow: 0, inside: true, dividers: true })
        })
    }

    test('Tab follows the trail across rows, the focused link is fully visible', async ({ page }) => {
        await open(page, { items: [...TRAIL.slice(0, 3), { title: 'useAccessibleCommand', href: '#a' }, { title: 'End' }] })
        const seen: string[] = []

        await page.locator('.origam-breadcrumb-item').first().focus()
        for (let i = 0; i < 4; i++) {
            seen.push(await page.evaluate(() => document.activeElement!.textContent!.trim()))
            expect(await page.evaluate(() => document.activeElement!.getBoundingClientRect().right)).toBeLessThanOrEqual((await page.locator('.origam-breadcrumb__items').boundingBox().then((b) => b!.x + b!.width)) + 0.5)
            await page.keyboard.press('Tab')
        }
        expect(seen).toEqual(['Home', 'Features', 'Composables', 'useAccessibleCommand'])
    })

    test('a menu in an item opens under its button, from the keyboard', async ({ page }) => {
        await open(page, { menu: true })
        expect((await measure(page)).overflow).toBe(0)
        const button = page.locator('[data-cy="crumb-menu"]')

        await button.focus()
        await page.keyboard.press('Enter')
        const entry = page.getByText('Deux', { exact: true })

        await expect(entry).toBeVisible()
        const [from, to] = [(await button.boundingBox())!, (await entry.boundingBox())!]

        expect(to.y).toBeGreaterThan(from.y)
        expect(Math.abs(to.x - from.x)).toBeLessThan(200)
        await page.keyboard.press('Escape')
        await expect(entry).toBeHidden()
        await expect(button).toBeFocused()
    })
})
