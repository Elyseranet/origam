/**
 * global-cta.spec.ts — le CTA « Crépuscule » est global (#1619, décision B1)
 *
 * Contrat : UNE instance dans `layouts/default.vue`, entre le contenu (`<main>`) et le pied de
 * page, sur toutes les pages publiques — jamais dans `layouts/admin.vue`.
 *  - échantillon d'une page de chaque type : accueil, éditoriale, fiche, légale, contact ;
 *  - une seule `section.home-cta`, qui suit `<main>` et précède `<footer>` ;
 *  - la commande `npm i origam` est copiable, le lien du dépôt est celui de la const du site ;
 *  - le texte est le même partout (titre « Install origam. », aucun titre propre à la page) ;
 *  - aucune page ne porte plus son ancienne fin de page (why-origam, wireframe) ;
 *  - le ciel part de la surface de la dernière section : couleur lue, pas supposée.
 */

import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

const SAMPLE = [
    { type: 'accueil', path: '/', sky: 'sunken' },
    { type: 'éditoriale', path: '/installation', sky: 'overlay' },
    { type: 'éditoriale (fr)', path: '/fr/support', sky: 'overlay' },
    { type: 'fiche composant', path: '/components/avatar', sky: 'default' },
    { type: 'fiche composable', path: '/composables/use-use-audio-player', sky: 'default' },
    { type: 'légale', path: '/legal', sky: 'overlay' },
    { type: 'confidentialité', path: '/privacy', sky: 'overlay' },
    { type: 'contact', path: '/contact', sky: 'overlay' },
    { type: 'pourquoi origam', path: '/why-origam', sky: 'sunken' },
    { type: 'wireframe', path: '/wireframe', sky: 'overlay' },
    { type: 'theming', path: '/theming', sky: 'overlay' }
] as const

const __dirname = dirname(fileURLToPath(import.meta.url))
const REPO_URL = 'https://github.com/Elyseranet/origam'

async function open (page: Page, path: string): Promise<void> {
    await page.goto(path, { waitUntil: 'load' })
    await page.locator('section.home-cta').waitFor({ state: 'attached', timeout: 30_000 })
}

for (const entry of SAMPLE) {
    test.describe(`${ entry.path } — CTA global (${ entry.type })`, () => {
        test('une seule instance, entre le contenu et le pied de page', async ({ page }) => {
            await open(page, entry.path)
            await expect(page.locator('section.home-cta')).toHaveCount(1)
            await expect(page.locator('h2#cta-title')).toHaveCount(1)

            const order = await page.evaluate(() => {
                const scene = document.querySelector('section.home-cta')!
                return {
                    followsMain: scene.previousElementSibling === document.querySelector('main'),
                    precedesFooter: scene.nextElementSibling === document.querySelector('footer.site-footer')
                }
            })
            expect(order).toEqual({ followsMain: true, precedesFooter: true })
        })

        test('texte unique, commande copiable, lien du dépôt', async ({ page, context }) => {
            await context.grantPermissions(['clipboard-read', 'clipboard-write'])
            await open(page, entry.path)

            await expect(page.locator('h2#cta-title')).toHaveText(/Install origam\.|Installez origam\./)
            await expect(page.locator('[data-cy="cta-command"] .origam-code__code')).toHaveText('npm i origam', { timeout: 30_000 })
            await expect(page.locator('[data-cy="cta-github"]')).toHaveAttribute('href', REPO_URL)

            const copy = page.locator('[data-cy="cta-copy"]')
            await copy.scrollIntoViewIfNeeded()
            // Avant l'hydratation (serveur de dev) le clic n'atteint aucun gestionnaire : on clique jusqu'à la réponse.
            await expect(async () => {
                await copy.click()
                expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('npm i origam')
            }).toPass({ timeout: 20_000 })
        })

        test(`le ciel part de la surface « ${ entry.sky } » déclarée par la page`, async ({ page }) => {
            await open(page, entry.path)
            const sky = await page.locator('section.home-cta').evaluate(el => el.style.getPropertyValue('--home-cta-bg'))
            if (entry.sky === 'sunken') expect(sky).toBe('')
            else expect(sky).toContain(`--origam-color__surface---${ entry.sky }`)
        })

        for (const mode of ['light', 'dark'] as const) {
            test(`aucune couture : le haut du ciel a la couleur de la dernière section (${ mode })`, async ({ page }) => {
                const baseURL = test.info().project.use.baseURL!
                await page.context().addCookies([{ name: 'origam-mode', value: mode, url: baseURL }])
                await open(page, entry.path)

                const colors = await page.evaluate(() => {
                    const transparent = (c: string): boolean => /^rgba\(.*, 0\)$|^transparent$/.test(c)
                    const article = document.querySelector('main article')!
                    const last = article.lastElementChild as HTMLElement
                    const own = getComputedStyle(last).backgroundColor
                    const scene = document.querySelector('section.home-cta')!
                    const probe = document.createElement('div')
                    probe.style.backgroundColor = 'var(--home-cta-bg)'
                    scene.append(probe)
                    const sky = getComputedStyle(probe).backgroundColor
                    probe.remove()
                    return { sky, last: transparent(own) ? getComputedStyle(document.body).backgroundColor : own }
                })
                expect(colors.sky).toBe(colors.last)
            })
        }
    })
}

test('les anciennes fins de page propres à why-origam et wireframe ont disparu', async ({ page }) => {
    for (const path of ['/why-origam', '/wireframe']) {
        await open(page, path)
        await expect(page.locator('[data-cy="why-cta"], [data-cy="wireframe-cta"]')).toHaveCount(0)
        await expect(page.getByText(/Ready to try it\?|Start building\./)).toHaveCount(0)
    }
})

test('aucune page éditoriale ne porte plus son propre CTA', async ({ page }) => {
    for (const path of ['/stability', '/roadmap', '/changelog', '/support', '/installation']) {
        await open(page, path)
        await expect(page.locator('section.home-cta')).toHaveCount(1)
        await expect(page.locator('article section.home-cta')).toHaveCount(0)
    }
})

test('le layout admin ne porte pas le CTA', () => {
    const layout = readFileSync(resolve(__dirname, '../../marketing/src/layouts/admin.vue'), 'utf8')
    expect(layout).not.toMatch(/home-cta|HomeCta/)
})
