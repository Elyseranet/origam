import { expect, test } from '@playwright/test'

import { readSettledStyle } from './_support/settled-style'
import { requireMarketingDb } from './_support/require-marketing-db'

/**
 * #1693 — ouvrir un OrigamSelect a la souris ne doit JAMAIS faire defiler la page.
 *
 * Cause : `OrigamMenu.handleFocusIn` (OrigamMenu.vue) refocalise `focusable[0]` du menu
 * quand le focus entre hors de lui. A cet instant le menu teleporte (`origam-overlay--absolute`,
 * conteneur statique en fin de body) n'est pas encore positionne : l'option vit en haut du
 * DOCUMENT. Sous `html { scroll-behavior: smooth }`, `.focus()` fait defiler jusqu'a elle.
 *
 * Mesure sur le playground de /components/btn (select « Preview theme », a ~16 000 px du haut) :
 * `scrollY` 15742 -> 0 avant correctif. Le scenario n'a pas pu etre reproduit dans Histoire
 * (le meme focus y est emis a y=-2718 sans defilement) : d'ou un spec marketing.
 */
requireMarketingDb()

test.describe('OrigamSelect — ouverture sans defilement (#1693)', () => {
    test.setTimeout(90000)

    const gotoPlayground = async (page: import('@playwright/test').Page) => {
        await page.goto('/components/btn', { waitUntil: 'load' })
        const select = page.locator('.origam-select', { hasText: /Preview theme/i }).first()
        await expect(select).toBeAttached({ timeout: 30000 })
        // positionnement instantane : on mesure ensuite avec le scroll-behavior reel du site
        await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto' })
        await select.evaluate(e => e.scrollIntoView({ block: 'center' }))
        await readSettledStyle(() => page.evaluate(() => scrollY))
        await page.evaluate(() => { document.documentElement.style.scrollBehavior = '' })
        expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('smooth')
        return select
    }

    test('clic souris + choix d\'une option : scrollY ne bouge a aucune frame', async ({ page }) => {
        const select = await gotoPlayground(page)
        await page.evaluate(() => {
            const w = window as unknown as { __min: number, __max: number }
            w.__min = w.__max = scrollY
            const tick = () => { w.__min = Math.min(w.__min, scrollY); w.__max = Math.max(w.__max, scrollY); requestAnimationFrame(tick) }
            tick()
        })
        const before = await page.evaluate(() => scrollY)
        expect(before).toBeGreaterThan(1000)

        await select.locator('.origam-field').first().click()
        await expect(page.locator('[role="option"]').first()).toBeVisible()
        await page.waitForTimeout(1500)
        await page.locator('[role="option"]').nth(1).click()
        await page.waitForTimeout(1500)

        const range = await page.evaluate(() => {
            const w = window as unknown as { __min: number, __max: number }
            return { min: w.__min, max: w.__max, now: scrollY }
        })
        expect(range).toEqual({ min: before, max: before, now: before })
    })

    test('non-regression clavier : fleches + Entree choisissent l\'option, sans defilement', async ({ page }) => {
        const select = await gotoPlayground(page)
        const before = await page.evaluate(() => scrollY)
        const input = select.locator('input').first()
        const valueBefore = await select.innerText()

        await input.focus({ preventScroll: true })
        await page.keyboard.press('ArrowDown')
        await expect(page.locator('[role="option"]').first()).toBeVisible()
        await page.keyboard.press('ArrowDown')
        await page.keyboard.press('ArrowDown')
        // l'option active est celle que l'input annonce (focus virtuel) ou qui a le focus reel
        const activeId = await input.getAttribute('aria-activedescendant')
        const focusedId = await page.evaluate(() => document.activeElement?.id ?? '')
        expect(activeId || focusedId).toMatch(/opt-/)
        await page.keyboard.press('Enter')
        await page.waitForTimeout(1200)

        expect(await select.innerText()).not.toBe(valueBefore)
        expect(await page.evaluate(() => scrollY)).toBe(before)
    })
})
