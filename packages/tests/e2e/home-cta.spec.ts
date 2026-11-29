/**
 * home-cta.spec.ts — CTA « Crépuscule » pleine largeur (#1596, maquette v12), global depuis #1619 (B1)
 *
 * Contrat :
 *  - <section> labellee par le H2 #cta-title, qui SUIT le mode du site (ciel
 *    clair en clair, ciel sombre en sombre — plus de sous-arbre force) ;
 *  - la commande `npm i origam` en heros, un bouton « Copier » (soleil) qui la place dans le
 *    presse-papiers, pnpm / yarn en ligne fine, et un bouton contour vers le depot GitHub ;
 *  - aucune image dans la section : le decor (ciel en degrade + trois plans de paysage) est un
 *    fond CSS decoratif `aria-hidden` ;
 *  - le titre et la description sont lisibles AA sur le ciel peint (mesure par
 *    pixels : home-cta-contrast.spec.ts).
 *
 * Le paysage et le parallaxe sont couverts par home-cta-scene.spec.ts, la presence sur toutes
 * les pages par global-cta.spec.ts.
 */

import { expect, test } from '@playwright/test'

import { applyBrand } from './_support/marketing-theme'

test.describe('HomeCta — CTA « Crépuscule »', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/', { waitUntil: 'load' })
        await page.locator('section.home-cta').waitFor({ state: 'attached' })
    })

    test('la section est labellee par le H2 #cta-title, unique', async ({ page }) => {
        const section = page.locator('section.home-cta')
        await expect(section).toBeVisible()
        await expect(section).toHaveAttribute('aria-labelledby', 'cta-title')
        await expect(page.locator('section.home-cta h2')).toHaveCount(1)
        await expect(page.locator('h2#cta-title')).toContainText('Install origam.')
    })

    test('la commande npm i origam est affichee, avec pnpm et yarn en ligne fine', async ({ page }) => {
        await expect(page.locator('[data-cy="cta-command"] .origam-code__code')).toHaveText('npm i origam', { timeout: 30_000 })
        const alternatives = page.locator('[data-cy="cta-alternatives"]')
        await expect(alternatives).toContainText('pnpm add origam')
        await expect(alternatives).toContainText('yarn add origam')
    })

    test('« Copier » place la commande dans le presse-papiers puis confirme', async ({ page, context }) => {
        await context.grantPermissions(['clipboard-read', 'clipboard-write'])
        const btn = page.locator('[data-cy="cta-copy"]')
        await btn.scrollIntoViewIfNeeded()
        await expect(btn).toContainText('Copy')
        // Un clic avant l'hydratation (serveur de dev : elle arrive tard) n'atteint aucun gestionnaire : on clique
        // jusqu'à ce que le composant réponde.
        await expect(async () => {
            await btn.click()
            await expect(btn).toContainText('Copied', { timeout: 1_500 })
        }).toPass({ timeout: 20_000 })
        expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('npm i origam')
    })

    test('« Voir le depot GitHub » mene au depot, dans un nouvel onglet', async ({ page }) => {
        const btn = page.locator('[data-cy="cta-github"]')
        await expect(btn).toBeVisible()
        await expect(btn).toHaveAttribute('href', 'https://github.com/Elyseranet/origam')
        await expect(btn).toHaveAttribute('target', '_blank')
        await expect(btn).toHaveAttribute('rel', /noopener/)
    })

    test('la description est rendue', async ({ page }) => {
        await expect(page.locator('[data-cy="cta-description"]')).toContainText('One command')
    })

    test('les deux boutons se focalisent au clavier', async ({ page }) => {
        for (const cy of ['cta-copy', 'cta-github']) {
            const btn = page.locator(`[data-cy="${ cy }"]`)
            await btn.focus()
            await expect(btn).toBeFocused()
        }
    })

    test('aucune image dans la section : le decor est un fond CSS', async ({ page }) => {
        await expect(page.locator('section.home-cta')).toHaveCount(1)
        await expect(page.locator('section.home-cta img')).toHaveCount(0)
    })

    for (const mode of ['light', 'dark'] as const) {
        test(`la section suit le mode du site (${ mode }) : aucun sous-arbre force`, async ({ page }) => {
            await applyBrand(page, 'origam', mode)
            await expect(page.locator('section.home-cta')).toHaveCount(1)
            await expect(page.locator('[data-mode] > section.home-cta')).toHaveCount(0)
            const sky = await page.locator('section.home-cta').evaluate(el => getComputedStyle(el).backgroundImage)
            expect(sky).toContain('linear-gradient')
        })
    }

    test('aucune cle i18n brute dans la section', async ({ page }) => {
        const text = await page.locator('section.home-cta').textContent()
        expect(text).not.toMatch(/\bcta\.[a-z_]+/)
    })
})
