/**
 * marketing-header-a11y.spec.ts — #1582, #1606, #1071
 *
 * Cible le site Nuxt (`playwright.marketing.config.ts`), en-tête (app bar) ouvert dans tous ses états :
 *  - #1582 : aucun `role="menu"` ne contient une liste (axe `aria-required-children`, critical). Les menus de
 *    navigation sont des disclosures : panneau `group`, déclencheur sans `aria-haspopup="menu"`.
 *  - #1606 : le nom accessible du bouton de langue commence par son texte visible (« FR »).
 *  - #1071 : sous 600 px, langue / mode restent atteignables (menu burger + bouton de mode), sans défilement
 *    horizontal et au clavier (Entrée ouvre, Échap ferme et rend le focus).
 *
 * Chaque élément est ciblé par son `data-cy` : `.appbar-actions` contient le bouton de mode clair / sombre, une
 * sonde qui clique à l'aveugle bascule le mode. Le mode est relu après chaque ouverture.
 */
import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'
import { waitForHydration } from './_support/hydration'

const BASE_URL = process.env.MARKETING_BASE_URL ?? 'http://localhost:3000'
const MODES = ['light', 'dark'] as const
const PAGES = ['/', '/components/btn'] as const
const HEADER_RULES = ['aria-required-children', 'label-content-name-mismatch']

async function openPage (page: Page, path: string, mode: (typeof MODES)[number]) {
    await page.goto(`${ BASE_URL }${ path }`, { waitUntil: 'load' })
    await waitForHydration(page)
    await page.locator('[data-cy="nav-mode-toggle"]').waitFor({ state: 'visible' })
    expect(await page.evaluate(() => document.documentElement.dataset.mode)).toBe(mode)
}

async function headerViolations (page: Page) {
    const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'])
        .exclude('nuxt-devtools-frame')
        .analyze()

    return results.violations
        .filter(v => ['critical', 'serious'].includes(v.impact ?? '') && HEADER_RULES.includes(v.id))
        .map(v => `${ v.id } ${ v.nodes.map(n => n.target.join(' ')).join(' | ') }`)
}

for (const mode of MODES) {
    test.describe(`en-tête a11y — ${ mode }`, () => {
        test.use({ colorScheme: mode })

        test.beforeEach(async ({ context }) => {
            await context.addCookies([{ name: 'origam-mode', value: mode, url: BASE_URL }])
        })

        for (const path of PAGES) {
            test(`1440 px ${ path } : menus ouverts sans violation (aria-required-children, label-content-name-mismatch)`, async ({ page }) => {
                await page.setViewportSize({ width: 1440, height: 900 })
                await openPage(page, path, mode)

                expect(await headerViolations(page), 'barre fermée').toEqual([])

                for (const trigger of ['[data-cy^="nav-section-"]', '.appbar-actions__btn--lang']) {
                    await page.locator(trigger).first().click()
                    await expect(page.locator('[role="group"][id^="origam-menu"]').first()).toBeVisible()
                    expect(await headerViolations(page), `ouvert via ${ trigger }`).toEqual([])
                    expect(await page.locator('[role="menu"]').count(), 'aucun role=menu').toBe(0)
                    await page.keyboard.press('Escape')
                }
            })

            test(`390 px ${ path } : burger ouvert sans violation`, async ({ page }) => {
                await page.setViewportSize({ width: 390, height: 844 })
                await openPage(page, path, mode)

                await page.locator('[data-cy="nav-mobile-trigger"]').click()
                await expect(page.locator('[data-cy="locale-option-mobile"]').first()).toBeVisible()
                expect(await headerViolations(page)).toEqual([])
                expect(await page.locator('[role="menu"]').count()).toBe(0)
            })
        }

        test('#1606 — le nom accessible du bouton de langue commence par son texte visible', async ({ page }) => {
            await page.setViewportSize({ width: 1440, height: 900 })
            await openPage(page, '/', mode)

            const lang = page.locator('.appbar-actions__btn--lang')
            const visible = ((await lang.innerText()).trim())
            const name = await lang.getAttribute('aria-label')

            expect(visible).toMatch(/^[A-Z]{2}$/)
            expect(name?.toLowerCase().startsWith(visible.toLowerCase())).toBe(true)
        })
    })
}

test.describe('#1071 — réglages atteignables sous 600 px', () => {
    test.use({ viewport: { width: 390, height: 844 } })

    test('mode visible (44 px), pas de défilement horizontal, langue changeable depuis le burger', async ({ page }) => {
        await openPage(page, '/', 'light')

        const box = await page.locator('[data-cy="nav-mode-toggle"]').boundingBox()
        expect(box?.width).toBeGreaterThanOrEqual(44)
        expect(box?.height).toBeGreaterThanOrEqual(44)
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)

        await page.locator('[data-cy="nav-mobile-trigger"]').click()
        await page.locator('[data-cy="locale-option-mobile"]', { hasText: /fran/i }).click()
        await page.waitForURL(/\/fr(\/|$)/)
        expect(await page.evaluate(() => document.documentElement.lang)).toMatch(/^fr/)
    })

    test('clavier : Entrée ouvre le burger, Échap le ferme et rend le focus au déclencheur', async ({ page }) => {
        await openPage(page, '/', 'light')

        const trigger = page.locator('[data-cy="nav-mobile-trigger"]')
        await trigger.focus()
        await page.keyboard.press('Enter')
        await expect(page.locator('[data-cy="locale-option-mobile"]').first()).toBeVisible()
        await expect(trigger).toHaveAttribute('aria-expanded', 'true')

        await page.keyboard.press('Escape')
        await expect(page.locator('[data-cy="locale-option-mobile"]')).toHaveCount(0)
        await expect(trigger).toBeFocused()
    })

    test('clavier : Tab traverse l\'en-tête (marque, recherche, mode, burger) sans jamais s\'arrêter sur une cible invisible', async ({ page }) => {
        await openPage(page, '/', 'light')
        await page.locator('.skip-link').focus()

        const stops: string[] = []
        for (let i = 0; i < 6; i++) {
            await page.keyboard.press('Tab')
            const stop = await page.evaluate(() => {
                const el = document.activeElement as HTMLElement
                return { cy: el.getAttribute('data-cy') ?? el.className, visible: el.getClientRects().length > 0 }
            })
            expect(stop.visible, stop.cy).toBe(true)
            stops.push(stop.cy)
        }

        expect(stops).toEqual(expect.arrayContaining(['brand-home', 'search-trigger-mobile', 'nav-mode-toggle', 'nav-mobile-trigger']))
    })
})
