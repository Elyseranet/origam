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

/**
 * #1642 — aucune ligne claire à la jonction CTA / pied de page.
 *
 * Sur une échelle d'écran non entière (zoom 125 %, Windows), le bas du CTA tombe à une
 * fraction de pixel physique : la rangée à cheval est couverte à ~73 % par le CTA puis ~27 %
 * par le pied de page, et ~20 % du fond du `body` (clair) transparaît. Mesuré à dpr 1,25 :
 * écart de luminance moyenne d'une rangée à ses voisines = 11,8 avant correctif ; <= 0,7
 * partout ailleurs (le bruit du paysage). Seuil à 3 : > 4x le bruit, < 1/3 de la couture.
 */
const SEAM_MAX_DEVIATION = 3
for (const dpr of [1, 1.25, 1.5]) {
    test.describe(`#1642 — jonction CTA / pied de page (dpr ${ dpr })`, () => {
        test.use({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: dpr })

        for (const fraction of [0, 0.25, 0.5, 0.75]) {
            test(`aucune rangée ne s'écarte de ses voisines (décalage ${ fraction }px)`, async ({ page }) => {
                await open(page, '/installation')
                await page.evaluate(f => {
                    document.querySelector('main')!.style.paddingBottom = `${ 40 + f }px`
                }, fraction)
                for (let i = 0; i < 2; i++) {
                    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
                    await page.waitForTimeout(700)
                }
                const top = await page.evaluate(() => document.querySelector('footer.site-footer')!.getBoundingClientRect().top)
                const buf = await page.screenshot()
                const worst = await page.evaluate(async ([b64, y0]) => {
                    const img = new Image()
                    img.src = `data:image/png;base64,${ b64 }`
                    await img.decode()
                    const ctx = new OffscreenCanvas(img.width, img.height).getContext('2d')!
                    ctx.drawImage(img, 0, 0)
                    const rows: number[] = []
                    const from = Math.round(y0 as number) - 6
                    for (let y = from; y < from + 12; y++) {
                        const d = ctx.getImageData(0, y, img.width, 1).data
                        let sum = 0
                        for (let k = 0; k < img.width; k++) sum += 0.2126 * d[k * 4] + 0.7152 * d[k * 4 + 1] + 0.0722 * d[k * 4 + 2]
                        rows.push(sum / img.width)
                    }
                    let max = 0
                    for (let i = 1; i < rows.length - 1; i++) max = Math.max(max, Math.abs(rows[i] - (rows[i - 1] + rows[i + 1]) / 2))
                    return max
                }, [buf.toString('base64'), top * dpr] as const)
                expect(worst, `écart maximal d'une rangée à ses voisines : ${ worst.toFixed(2) }`).toBeLessThan(SEAM_MAX_DEVIATION)
            })
        }
    })
}
