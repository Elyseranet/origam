/**
 * editorial-pages.spec.ts — les cinq pages éditoriales dans l'identité enso (#1587)
 *
 * Contrat, sur installation, stabilité, roadmap, changelog et support :
 *  - l'en-tête commun « Vallée » de la famille `editorial` : un seul h1, relié à son id ;
 *  - la scène « Crépuscule » (`section.home-cta`) est globale (#1619) : elle suit le `<main>`, hors de
 *    l'`<article>`, et son ciel part du fond de la dernière section (`ctaSurface`, `overlay` sauf `closing`
 *    contraire : /stability finit sur sa liste de règles, `default`) : ce fond est bien celui annoncé, sans quoi
 *    le ciel aurait une couture ;
 *  - son titre est le texte unique du site ;
 *  - les fonds alternent (une section `overlay` avant la scène, et une `default` s'il y en a plusieurs) ;
 *  - aucun débordement horizontal à 1440 et à 390 px, clair comme sombre ;
 *  - axe : 0 violation critical/serious.
 */

import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

const PAGES = [
    { path: '/installation', root: 'page-installation', title: 'installation-title' },
    { path: '/stability', root: 'page-stability', title: 'stability-title', closing: 'default' },
    { path: '/migration', root: 'page-migration', title: 'migration-title', closing: 'overlay' },
    { path: '/roadmap', root: 'page-roadmap', title: 'roadmap-title' },
    { path: '/changelog', root: 'page-changelog', title: 'changelog-title' },
    { path: '/support', root: 'page-support', title: 'support-title' }
] as const satisfies readonly { path: string, root: string, title: string, closing?: 'default' | 'overlay' }[]

const VIEWPORTS = [{ width: 1440, height: 900 }, { width: 390, height: 844 }] as const

async function open (page: Page, path: string, mode: 'light' | 'dark'): Promise<void> {
    const baseURL = test.info().project.use.baseURL!
    await page.context().addCookies([{ name: 'origam-mode', value: mode, url: baseURL }])
    await page.goto(path, { waitUntil: 'load' })
    await page.locator('section.home-cta').waitFor({ state: 'attached', timeout: 30_000 })
}

/** Couleur résolue d'un token de surface : on la lit sur une sonde, `getComputedStyle` ne résout pas un `var()` brut. */
function surfaceColors (page: Page): Promise<{ overlay: string, default: string }> {
    return page.evaluate(() => {
        const read = (token: string): string => {
            const probe = document.createElement('div')
            probe.style.backgroundColor = `var(${ token })`
            document.body.append(probe)
            const color = getComputedStyle(probe).backgroundColor
            probe.remove()
            return color
        }
        return { overlay: read('--origam-color__surface---overlay'), default: read('--origam-color__surface---default') }
    })
}

for (const entry of PAGES) {
    test.describe(`${ entry.path } — page éditoriale enso`, () => {
        test('en-tête « Vallée » éditorial, un seul h1 relié à son id', async ({ page }) => {
            await open(page, entry.path, 'light')
            await expect(page.locator('[data-cy="enso-page-header"]')).toHaveCount(1)
            await expect(page.locator('[data-cy="enso-page-header"]')).toHaveAttribute('data-category', 'editorial')
            await expect(page.locator('h1')).toHaveCount(1)
            await expect(page.locator(`h1#${ entry.title }`)).toBeVisible()
        })

        test('la scène Crépuscule globale suit la page et part du fond overlay de sa dernière section', async ({ page }) => {
            await open(page, entry.path, 'light')

            const closing = await page.locator(`[data-cy="${ entry.root }"]`).evaluate((article) => {
                const last = article.lastElementChild as HTMLElement
                const scene = document.querySelector('section.home-cta') as HTMLElement
                return {
                    sceneInsideArticle: article.contains(scene),
                    sceneFollowsMain: article.closest('main')!.nextElementSibling === scene,
                    labelledBy: scene.getAttribute('aria-labelledby'),
                    skyFrom: scene.style.getPropertyValue('--home-cta-bg'),
                    lastBg: getComputedStyle(last).backgroundColor
                }
            })

            expect(closing.sceneInsideArticle).toBe(false)
            expect(closing.sceneFollowsMain).toBe(true)
            expect(closing.labelledBy).toBe('cta-title')
            const surface: 'default' | 'overlay' = 'closing' in entry ? entry.closing : 'overlay'
            expect(closing.skyFrom).toContain(`--origam-color__surface---${ surface }`)
            expect(closing.lastBg).toBe((await surfaceColors(page))[surface])
        })

        test('la scène porte le texte unique du site, pas un titre propre à la page', async ({ page }) => {
            await open(page, entry.path, 'light')
            await expect(page.locator('h2#cta-title')).toHaveText('Install origam.')
        })

        test('les fonds alternent : une section overlay en fin de page, et une default quand il y en a plusieurs', async ({ page }) => {
            await open(page, entry.path, 'light')
            const colors = await surfaceColors(page)
            const backgrounds = await page.locator(`[data-cy="${ entry.root }"] > section`)
                .evaluateAll(sections => sections.map(s => getComputedStyle(s).backgroundColor))

            expect(backgrounds).toContain(colors.overlay)
            if (backgrounds.length > 1) expect(backgrounds).toContain(colors.default)
        })

        for (const mode of ['light', 'dark'] as const) {
            for (const viewport of VIEWPORTS) {
                test(`aucun débordement horizontal (${ mode }, ${ viewport.width } px)`, async ({ page }) => {
                    await page.setViewportSize(viewport)
                    await open(page, entry.path, mode)
                    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
                    expect(overflow).toBeLessThanOrEqual(0)
                })
            }
        }

        test('axe : 0 violation critical/serious', async ({ page }) => {
            await open(page, entry.path, 'light')
            const results = await new AxeBuilder({ page })
                .include(`[data-cy="${ entry.root }"]`)
                .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
                .analyze()
            expect(results.violations.filter(v => v.impact === 'critical' || v.impact === 'serious')).toEqual([])
        })
    })
}
