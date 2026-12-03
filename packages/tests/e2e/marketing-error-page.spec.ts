/**
 * marketing-error-page.spec.ts — la page d'erreur « Le cercle ouvert » (#1749)
 *
 * Contrat :
 *  - une adresse inconnue répond HTTP 404 ET rend la page enso (eyebrow, ensō à la place du zéro,
 *    titre h1, liens, `noindex`), dans le layout du site (barre du haut, pied de page), sans second CTA ;
 *  - clair, sombre, 390 px : aucun défilement horizontal, aucune violation axe serious/critical ;
 *  - EN et FR ; le lien « Retour à l'accueil » reste dans la langue courante ;
 *  - « Chercher sur le site » ouvre la palette de recherche existante ;
 *  - la variante 500 (« Réessayer » à la place de « Parcourir ») est provoquée côté client en posant une
 *    erreur dans le payload de Nuxt : aucune route de debug n'existe en production.
 */

import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const UNKNOWN_EN = '/this-page-does-not-exist'
const UNKNOWN_FR = '/fr/cette-page-nexiste-pas'
const MODES = ['light', 'dark'] as const
const VIEWPORTS = [{ width: 1440, height: 900 }, { width: 390, height: 844 }] as const

async function open (page: Page, path: string, mode: 'light' | 'dark') {
    const baseURL = test.info().project.use.baseURL!
    await page.context().addCookies([
        { name: 'origam-theme', value: 'origam', url: baseURL },
        { name: 'origam-mode', value: mode, url: baseURL }
    ])
    const response = await page.goto(path, { waitUntil: 'load' })
    await page.locator('[data-cy="error-page"]').waitFor({ state: 'visible', timeout: 30_000 })
    // En dev, le SCSS des SFC est injecté après `load` : on attend la règle de l'ensō.
    await page.waitForFunction(() => getComputedStyle(document.querySelector('[data-cy="error-page-ground"]')!).backgroundImage.includes('url('), undefined, { timeout: 30_000 })
    return response!
}

/**
 * Audit axe. Exclus : le bouton « Change language » du header (échoue `label-content-name-mismatch` sur toutes
 * les pages, #1606, hors périmètre) et la pastille des devtools Nuxt, qui n'existe qu'en dev.
 */
function axe (page: Page) {
    return new AxeBuilder({ page }).exclude('button[aria-label="Change language"]').exclude('nuxt-devtools-frame').exclude('#nuxt-devtools-anchor').analyze()
}

/** Pose une erreur 500 dans le payload Nuxt (ce que fait `showError`), une fois l'application hydratée. */
async function raise500 (page: Page) {
    await page.goto('/', { waitUntil: 'load' })
    await expect.poll(() => page.evaluate(() => {
        const nuxt = (document.getElementById('__nuxt') as any)?.__vue_app__?.config.globalProperties.$nuxt
        if (!nuxt || nuxt.isHydrating) return false
        nuxt.payload.error = { statusCode: 500, statusMessage: 'Server Error', message: 'Server Error' }
        return true
    }), { timeout: 30_000 }).toBe(true)
    await page.locator('[data-cy="error-page"]').waitFor({ state: 'visible', timeout: 30_000 })
}

for (const mode of MODES) {
    for (const viewport of VIEWPORTS) {
        test.describe(`404 — ${ mode } ${ viewport.width }px`, () => {
            test.use({ viewport })

            test('statut HTTP 404 et page enso complète', async ({ page }) => {
                const response = await open(page, UNKNOWN_EN, mode)
                expect(response.status()).toBe(404)

                const root = page.locator('[data-cy="error-page"]')
                await expect(root).toHaveAttribute('data-status', '404')
                await expect(page.locator('h1')).toHaveCount(1)
                await expect(page.locator('[data-cy="error-page-title"]')).toHaveText("This page isn't here.")
                await expect(page.locator('[data-cy="error-page-eyebrow"]')).toHaveText('Error 404')
                await expect(page.locator('[data-cy="error-page-intro"]')).toContainText('The address leads nowhere.')

                // « 4 ○ 4 » : un seul ensō, peint, et le code est masqué aux lecteurs d'écran (l'eyebrow le dit déjà).
                await expect(page.locator('[data-cy="error-page-ring"]')).toHaveCount(1)
                await expect(page.locator('[data-cy="error-page-code"]')).toHaveAttribute('aria-hidden', 'true')
                const ring = await page.locator('[data-cy="error-page-ring"]').evaluate((el) => {
                    const cs = getComputedStyle(el)
                    return { image: cs.backgroundImage, width: el.getBoundingClientRect().width, mask: cs.maskImage || cs.webkitMaskImage }
                })
                expect(ring.image).toContain('enso-open')
                expect(ring.width).toBeGreaterThan(60)
                expect(ring.mask).toContain('conic-gradient')

                // Liens : accueil, composants, recherche — et le layout du site autour.
                await expect(page.locator('[data-cy="error-page-home"]')).toHaveAttribute('href', '/')
                await expect(page.locator('[data-cy="error-page-components"]')).toHaveAttribute('href', '/components')
                await expect(page.locator('[data-cy="error-page-search"]')).toBeVisible()
                await expect(page.locator('[data-cy="error-page-retry"]')).toHaveCount(0)
                await expect(page.locator('[data-cy="brand-home"]')).toBeVisible()
                await expect(page.locator('footer')).toHaveCount(1)
                await expect(page.locator('[data-cy="home-cta"]')).toHaveCount(0)
            })

            test('noindex et titre localisé', async ({ page }) => {
                await open(page, UNKNOWN_EN, mode)
                await expect(page.locator('meta[name="robots"][content="noindex"]')).toHaveCount(1)
                await expect(page).toHaveTitle(/This page isn't here\./)
            })

            test('aucun défilement horizontal, cibles tactiles >= 44 px', async ({ page }) => {
                await open(page, UNKNOWN_EN, mode)
                const m = await page.evaluate(() => ({
                    overflow: document.documentElement.scrollWidth - window.innerWidth,
                    targets: [...document.querySelectorAll('[data-cy="error-page-actions"] a, [data-cy="error-page-actions"] button')]
                        .map(el => Math.round(el.getBoundingClientRect().height))
                }))
                expect(m.overflow).toBeLessThanOrEqual(0)
                expect(m.targets.length).toBe(3)
                for (const h of m.targets) expect(h).toBeGreaterThanOrEqual(44)
            })

            test('axe : aucune violation serious/critical', async ({ page }) => {
                await open(page, UNKNOWN_EN, mode)
                const { violations } = await axe(page)
                const blocking = violations.filter(v => v.impact === 'serious' || v.impact === 'critical')
                expect(blocking.map(v => `${ v.id }: ${ v.nodes.map(n => n.target.join(' ')).join(' | ') }`)).toEqual([])
            })
        })
    }
}

test.describe('404 — comportement', () => {
    test.use({ viewport: VIEWPORTS[0] })

    test('en français : textes FR et lien d\'accueil dans la langue', async ({ page }) => {
        const response = await open(page, UNKNOWN_FR, 'light')
        expect(response.status()).toBe(404)
        await expect(page.locator('[data-cy="error-page-title"]')).toHaveText("Cette page n'est pas ici.")
        await expect(page.locator('[data-cy="error-page-eyebrow"]')).toHaveText('Erreur 404')
        await expect(page.locator('[data-cy="error-page-home"]')).toHaveText("Retour à l'accueil")
        await expect(page.locator('[data-cy="error-page-home"]')).toHaveAttribute('href', '/fr')
    })

    test('« Chercher sur le site » ouvre la palette de recherche', async ({ page }) => {
        await open(page, UNKNOWN_EN, 'light')
        const palette = page.locator('[data-cy="global-command-palette"]')
        await expect.poll(async () => {
            await page.locator('[data-cy="error-page-search"]').click()
            return palette.isVisible()
        }, { timeout: 20_000 }).toBe(true)
    })

    test('« Retour à l\'accueil » efface l\'erreur et ouvre l\'accueil', async ({ page }) => {
        await open(page, UNKNOWN_EN, 'light')
        // Le premier clic peut tomber avant l'hydratation ; on re-clique, mais avec un délai court : une fois
        // l'erreur effacée, le bouton n'existe plus et un clic sans délai attendrait jusqu'à la fin du poll.
        await expect.poll(async () => {
            await page.locator('[data-cy="error-page-home"]').click({ timeout: 1_000 }).catch(() => {})
            return page.locator('[data-cy="error-page"]').count()
        }, { timeout: 20_000 }).toBe(0)
        await expect(page).toHaveURL(/\/$/)
    })

    test('l\'ensō se dessine, puis reste complet sous prefers-reduced-motion', async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'reduce' })
        await open(page, UNKNOWN_EN, 'light')
        const still = await page.evaluate(() => ({
            animation: getComputedStyle(document.querySelector('[data-cy="error-page-ring"]')!).animationName,
            petals: getComputedStyle(document.querySelector('[data-cy="enso-petals"]')!).display
        }))
        expect(still.animation).toBe('none')
        expect(still.petals).toBe('none')
    })

    test('avec animation : l\'ensō a une animation de tracé et les pétales tombent', async ({ page }) => {
        await page.emulateMedia({ reducedMotion: 'no-preference' })
        await open(page, UNKNOWN_EN, 'light')
        const live = await page.evaluate(() => ({
            ring: getComputedStyle(document.querySelector('[data-cy="error-page-ring"]')!).animationName,
            petal: getComputedStyle(document.querySelector('.enso-petals__petal')!).animationName
        }))
        expect(live.ring).not.toBe('none')
        expect(live.petal).not.toBe('none')
    })
})

for (const mode of MODES) {
    for (const viewport of VIEWPORTS) {
        test.describe(`500 — ${ mode } ${ viewport.width }px`, () => {
            test.use({ viewport })

            test.beforeEach(async ({ page }) => {
                const baseURL = test.info().project.use.baseURL!
                await page.context().addCookies([
                    { name: 'origam-theme', value: 'origam', url: baseURL },
                    { name: 'origam-mode', value: mode, url: baseURL }
                ])
                await raise500(page)
            })

            test('variante serveur : « 5 ○ ○ », « Réessayer » à la place de « Parcourir »', async ({ page }) => {
                await expect(page.locator('[data-cy="error-page"]')).toHaveAttribute('data-status', '500')
                await expect(page.locator('[data-cy="error-page-eyebrow"]')).toHaveText('Error 500')
                await expect(page.locator('[data-cy="error-page-title"]')).toHaveText('Something broke on our side.')
                await expect(page.locator('[data-cy="error-page-ring"]')).toHaveCount(2)
                await expect(page.locator('[data-cy="error-page-retry"]')).toBeVisible()
                await expect(page.locator('[data-cy="error-page-components"]')).toHaveCount(0)
                await expect(page.locator('[data-cy="error-page-home"]')).toBeVisible()
                await expect(page.locator('[data-cy="error-page-search"]')).toBeVisible()
                await expect(page.locator('meta[name="robots"][content="noindex"]')).toHaveCount(1)
                expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0)
            })

            test('axe : aucune violation serious/critical', async ({ page }) => {
                const { violations } = await axe(page)
                const blocking = violations.filter(v => v.impact === 'serious' || v.impact === 'critical')
                expect(blocking.map(v => `${ v.id }: ${ v.nodes.map(n => n.target.join(' ')).join(' | ') }`)).toEqual([])
            })
        })
    }
}
