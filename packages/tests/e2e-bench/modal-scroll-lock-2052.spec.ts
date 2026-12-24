import { expect, test, type Page } from '@playwright/test'
import { openFixture } from './_support/fixture'

/**
 * #2052 — a modal blocks the page scroll and restores it in place. Classic scrollbars are kept
 * (headless hides them by default) so a width jump is measurable.
 */
test.use({ launchOptions: { ignoreDefaultArgs: ['--hide-scrollbars'] } })

const scrollY = (page: Page) => page.evaluate(() => window.scrollY)
const width = (page: Page) => page.locator('[data-cy="trigger"]').evaluate(el => [el.parentElement!.getBoundingClientRect().width, el.getBoundingClientRect().left])

const scrolls = async (page: Page) => {
    const before = await scrollY(page)
    await page.mouse.move(5, 5)
    await page.mouse.wheel(0, 300)
    await page.keyboard.press('PageDown')
    await page.waitForTimeout(600)
    return (await scrollY(page)) !== before
}

const prepare = async (page: Page, scenario: string) => {
    await openFixture(page, 'A11yScrollLock', { scenario })
    await page.evaluate(() => window.scrollTo(0, 200))
    await expect.poll(() => scrollY(page)).toBe(200)
}

test.describe('Blocage du defilement (#2052)', () => {
    for (const scenario of ['dialog', 'overlay', 'drawer', 'palette']) {
        test(`${scenario} : bloque, sans saut, puis rend la meme position`, async ({ page }) => {
            await prepare(page, scenario)
            const before = await width(page)
            await page.locator('[data-cy="trigger"]').click()
            await page.waitForTimeout(600)
            const locked = await scrollY(page)
            expect(await scrolls(page)).toBe(false)
            expect(await width(page)).toEqual(before)
            await page.keyboard.press('Escape')
            await page.waitForTimeout(800)
            expect(await scrollY(page)).toBe(locked)
            expect(await width(page)).toEqual(before)
            expect(await scrolls(page)).toBe(true)
        })
    }

    test('deux modales empilees : le blocage tient jusqu\'a la derniere', async ({ page }) => {
        await prepare(page, 'stack')
        await page.locator('[data-cy="trigger"]').click()
        await page.locator('[data-cy="inner-trigger"]').click()
        await page.waitForTimeout(600)
        const locked = await scrollY(page)
        expect(await scrolls(page)).toBe(false)
        await page.keyboard.press('Escape')
        await page.waitForTimeout(800)
        await expect(page.locator('[role="dialog"]')).toHaveCount(1)
        expect(await scrolls(page)).toBe(false)
        await page.keyboard.press('Escape')
        await page.waitForTimeout(800)
        expect(await scrollY(page)).toBe(locked)
        expect(await scrolls(page)).toBe(true)
    })

    test('dialog ouvert des le montage : bloque', async ({ page }) => {
        await openFixture(page, 'A11yScrollLock', { scenario: 'mounted' })
        await expect(page.locator('[role="dialog"]')).toBeVisible()
        await page.waitForTimeout(600)
        expect(await scrolls(page)).toBe(false)
        await expect.poll(() => page.evaluate(() => !!document.activeElement?.closest('[role="dialog"]'))).toBe(true)
    })

    test('dialog contenu dans un bloc de la page : ne bloque pas', async ({ page }) => {
        await openFixture(page, 'A11yScrollLock', { scenario: 'contained' })
        await expect(page.locator('[role="dialog"]')).toBeVisible()
        await page.waitForTimeout(600)
        await page.mouse.move(1000, 600)
        await page.mouse.wheel(0, 300)
        await expect.poll(() => scrollY(page)).toBeGreaterThan(0)
    })

    for (const scenario of ['menu', 'select', 'tooltip']) {
        test(`${scenario} : ne bloque pas`, async ({ page }) => {
            await prepare(page, scenario)
            const trigger = page.locator('[data-cy="trigger"]')
            if (scenario === 'tooltip') await trigger.hover()
            else await trigger.click()
            await page.waitForTimeout(600)
            const before = await scrollY(page)
            await page.mouse.move(1000, 600)
            await page.mouse.wheel(0, 300)
            await expect.poll(() => scrollY(page)).not.toBe(before)
        })
    }
})
