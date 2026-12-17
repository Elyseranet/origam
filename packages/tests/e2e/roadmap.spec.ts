/**
 * roadmap — spec e2e (DS-first), mise en page « direction A » (#1648)
 *
 * - La page charge sans erreur JS console
 * - Le H1 hero et les titres de section sont des OrigamTitle
 * - Le lien d'ancrage du hero atterrit SOUS l'app bar fixe
 * - « Déjà livré » : 4 chiffres en filets, calculés au build (BUILD_STATS), et un
 *   lien vers /changelog ; plus de section « Où nous en sommes » (outillage interne)
 * - La frise : 3 horizons dans l'ordre (En cours, Prochain, Plus tard), tous
 *   visibles (plus de <details>), un seul chantier mis en avant (3.0.0)
 * - L'index du catalogue : un pavé pastel par catégorie servie par l'API, qui mène
 *   à /components, sans compte gravé nulle part
 * - Aucun résidu des anciennes sections (statut, vagues `roadmap-delivered__wave`)
 * - Audit a11y axe-core : 0 violation critical/serious
 *
 * Retiré avec la refonte, et pourquoi : le panneau de statut (11 items, outillage
 * interne exclu par la décision 5), les pastilles de date de mesure (plus de
 * pastille), les `<details>` des phases (la frise montre tout), les puces par
 * composant du catalogue (remplacées par l'index de catégories).
 *
 * Run :
 *   npm exec -w @origam/tests -- playwright test \
 *     --config=playwright.marketing.config.ts roadmap.spec.ts --project=chromium
 */

import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { waitForHydration } from './_support/hydration'

// @ts-expect-error script .mjs sans déclaration de types
import { measure } from '../../marketing/scripts/generate-build-stats.mjs'

/** Chiffres que le build mesure dans le dépôt (#1545) : la page doit afficher ceux-là. */
const STATS = measure()

const BASE = '/roadmap'

test.describe('roadmap — DS-first', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(BASE)
        await waitForHydration(page)
    })

    test('la page se charge sans erreur JS console', async ({ page }) => {
        const errors: string[] = []
        page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })
        await page.goto(BASE)
        await waitForHydration(page)
        // Sans base de données (CI), l'API du catalogue répond 503 : c'est l'état dégradé testé plus bas.
        const criticalErrors = errors.filter(e =>
            !e.includes('favicon') && !e.includes('DevTools') && !e.includes('503')
        )
        expect(criticalErrors).toHaveLength(0)
    })

    test('le h1 hero est rendu par OrigamTitle (.origam-title)', async ({ page }) => {
        const heroTitle = page.locator('#roadmap-title')
        await expect(heroTitle).toBeVisible()
        await expect(heroTitle).toHaveClass(/origam-title/)
    })

    test('les titres de section sont des OrigamTitle (h2), sans section « statut »', async ({ page }) => {
        const sectionTitles = page.locator(
            '#roadmap-delivered-title, #roadmap-phases-title, #roadmap-catalogue-title'
        )
        await expect(sectionTitles).toHaveCount(3)
        for (let i = 0; i < 3; i++) {
            await expect(sectionTitles.nth(i)).toHaveClass(/origam-title/)
        }
        await expect(page.locator('#roadmap-status-title')).toHaveCount(0)
        await expect(page.locator('[data-cy="roadmap-status"]')).toHaveCount(0)
    })

    test('aucun outillage interne ni reste des anciennes sections', async ({ page }) => {
        const article = page.locator('[data-cy="page-roadmap"]')
        await expect(article).not.toContainText(/SonarQube|Dependabot|Turborepo|sigstore|architecture guards/i)
        await expect(page.locator('[class*="roadmap-delivered__wave"]')).toHaveCount(0)
        await expect(page.locator('[data-cy="roadmap-status-panel"]')).toHaveCount(0)
    })

    /*
     * L'assertion qui compte n'est pas « le lien existe » mais « la cible est LISIBLE
     * après le saut » : l'app bar est en `position: fixed`, et sans `scroll-margin` le
     * titre visé atterrit à `top: 0`, donc sous la barre.
     */
    test('le lien d\'ancrage du hero amène sa cible sous l\'app bar fixe', async ({ page }) => {
        const bar = page.locator('.origam-app-bar').first()
        const barHeight = (await bar.boundingBox())?.height ?? 0
        expect(barHeight).toBeGreaterThan(0)

        const link = page.locator('[data-cy="roadmap-hero-phases-link"]')
        await expect(link).toHaveClass(/origam-btn/)
        await link.click()
        await page.waitForTimeout(800)

        const box = await page.locator('#roadmap-phases-title').boundingBox()
        expect(box).not.toBeNull()
        expect(box!.y).toBeGreaterThanOrEqual(barHeight)
    })

    test('« déjà livré » : 4 chiffres en filets, ceux que le build mesure', async ({ page }) => {
        const items = page.locator('[data-cy="roadmap-overview"] > li')
        await expect(items).toHaveCount(4)

        const values = await page.locator('.roadmap-stats__value').allTextContents()
        expect(values).toEqual([
            String(STATS.componentFamilies),
            String(STATS.composables),
            String(STATS.directives),
            String(STATS.a11ySweptStories)
        ])

        // Des filets, pas des cartes : une bordure haute et basse sur la liste, une séparation entre items.
        const listBorders = await page.locator('[data-cy="roadmap-overview"]').evaluate((el) => {
            const style = getComputedStyle(el)
            return [style.borderTopWidth, style.borderBottomWidth]
        })
        expect(listBorders).toEqual(['1px', '1px'])
        await expect(page.locator('[data-cy="roadmap-overview"] .origam-card')).toHaveCount(0)
    })

    test('aucune tuile de chiffre orpheline (4 sur une ligne à 1440 px)', async ({ page }) => {
        const tops = await page.locator('[data-cy="roadmap-overview"] > li')
            .evaluateAll(els => els.map(el => Math.round(el.getBoundingClientRect().top)))
        expect(new Set(tops).size).toBe(1)
    })

    test('le déjà-livré renvoie au changelog, sans liste de vagues (#1648)', async ({ page }) => {
        await expect(page.locator('[data-cy="roadmap-delivered-waves"]')).toHaveCount(0)
        await expect(page.locator('[data-cy="roadmap-delivered-changelog"]')).toHaveAttribute('href', /\/changelog$/)
    })

    test('la frise : trois horizons ordonnés, sans trimestre, tous visibles', async ({ page }) => {
        const phases = page.locator('[data-cy^="roadmap-phase-"]')
        await expect(phases).toHaveCount(3)
        await expect(page.locator('[data-cy="page-roadmap"]')).not.toContainText(/Q[1-4] 20\d\d|> 6 MONTHS/)
        await expect(phases.nth(0)).toContainText('In progress')
        await expect(phases.nth(1)).toContainText('Next')
        await expect(phases.nth(2)).toContainText('Later')
        await expect(phases.nth(2)).toContainText('no announced date')

        // Plus de <details> : chaque chantier est lisible sans rien ouvrir.
        await expect(page.locator('[data-cy="roadmap-phases"] details')).toHaveCount(0)
        const items = page.locator('.roadmap-horizon__item')
        // #1560 — 3 chantiers livrés (playground, theme builder, figure) retirés : 11.
        await expect(items).toHaveCount(11)
        for (let i = 0; i < 11; i++) await expect(items.nth(i)).toBeVisible()
    })

    test('la frise est horizontale à 1440 px, verticale à 390 px', async ({ page }) => {
        const tops = () => page.locator('.roadmap-horizon').evaluateAll(els => els.map(el => Math.round(el.getBoundingClientRect().top)))
        expect(new Set(await tops()).size).toBe(1)

        await page.setViewportSize({ width: 390, height: 844 })
        expect(new Set(await tops()).size).toBe(3)
    })

    test('le découpage en modules est le seul chantier mis en avant (pastel lavande)', async ({ page }) => {
        const highlighted = page.locator('.roadmap-horizon__item--highlight')
        await expect(highlighted).toHaveCount(1)
        await expect(highlighted).toContainText('3.0.0')
        await expect(highlighted).toContainText('no announced date')
    })

    test('le cerisier de la maquette orne le chantier 3.0.0, et lui seul', async ({ page }) => {
        const sakura = page.locator('[data-cy="roadmap-sakura"]')
        await expect(sakura).toHaveCount(1)
        await expect(page.locator('.roadmap-horizon__item--highlight [data-cy="roadmap-sakura"]')).toHaveCount(1)
        const image = await sakura.evaluate(el => getComputedStyle(el).backgroundImage)
        expect(image).toContain('sakura-corner')
    })

    test('chaque chantier garde son titre et sa description', async ({ page }) => {
        const items = page.locator('.roadmap-horizon__item')
        const count = await items.count()
        for (let i = 0; i < count; i++) {
            expect(((await items.nth(i).locator('.roadmap-horizon__item-title').textContent()) ?? '').trim().length).toBeGreaterThan(0)
            expect(((await items.nth(i).locator('.roadmap-horizon__item-desc').textContent()) ?? '').trim().length).toBeGreaterThan(0)
        }
    })

    /*
     * ⛔ Le job CI `test-e2e-marketing` n'a NI service postgres NI variables `NUXT_DB_*`,
     * donc `/api/reference/component` y répond 503. La branche est choisie sur le STATUT
     * RÉEL de l'API, jamais sur une supposition : catalogue servi → un pavé par
     * catégorie, qui mène à /components ; catalogue indisponible → l'état dégradé
     * `origam-empty-state` au lieu d'un trou blanc.
     */
    test('l\'index du catalogue : un pavé pastel par catégorie servie, qui mène à /components', async ({ page, request }) => {
        const section = page.locator('[data-cy="roadmap-catalogue"]')
        await expect(section).toBeVisible()

        const catalogResponse = await request.get('/api/reference/component')

        if (!catalogResponse.ok()) {
            console.warn(`[diagnostic] /api/reference/component → ${ catalogResponse.status() } : état dégradé vérifié, pas le catalogue.`)
            await expect(page.locator('[data-cy="roadmap-catalogue-empty"]')).toBeVisible()
            await expect(page.locator('[data-cy="roadmap-catalogue-groups"]')).toHaveCount(0)
            await expect(page.locator('[data-cy="roadmap-catalogue-empty-link"]')).toHaveAttribute('href', /\/components$/)
            return
        }

        const catalog = await catalogResponse.json()
        const categories: string[] = await (await request.get('/api/reference/categories/component')).json()
        await expect(page.locator('[data-cy="roadmap-catalogue-empty"]')).toHaveCount(0)

        // Toutes les catégories servies sont rendues, plus AU PLUS un bucket « Other » (#954).
        const tiles = page.locator('[data-cy^="roadmap-catalogue-category-"]')
        const tileCount = await tiles.count()
        expect(tileCount).toBeGreaterThanOrEqual(categories.length)
        expect(tileCount).toBeLessThanOrEqual(categories.length + 1)

        for (const category of categories) {
            const slug = category.toLowerCase().replace(/[^a-z0-9]+/g, '-')
            await expect(page.locator(`[data-cy="roadmap-catalogue-category-${ slug }"]`)).toHaveCount(1)
        }

        // Les compteurs des pavés somment le catalogue servi.
        const counts = await tiles.evaluateAll(els => els.map(el => Number(el.querySelector('.roadmap-catalogue__count')!.textContent!.match(/\d+/)![0])))
        expect(counts.reduce((sum, n) => sum + n, 0)).toBe(catalog.length)
        await expect(page.locator('#roadmap-catalogue-title')).toContainText(String(catalog.length))

        await expect(tiles.first()).toHaveClass(/origam-card/)
        await expect(tiles.first()).toHaveAttribute('href', /\/components$/)
        await expect(page.locator('[data-cy="roadmap-catalogue-browse"]')).toHaveAttribute('href', /\/components$/)

        // Chaque pavé est peint d'un pastel (fond ≠ fond de page).
        const painted = await tiles.first().evaluate(el => getComputedStyle(el).backgroundColor)
        expect(painted).not.toBe('rgba(0, 0, 0, 0)')
    })

    test('l\'eyebrow du hero est celui de l\'en-tete commun (#1587), sans pastille', async ({ page }) => {
        const badge = page.locator('[data-cy="page-header-eyebrow"] [data-cy="roadmap-hero-badge"]')
        await expect(badge).toBeVisible()
        await expect(page.locator('[data-cy="page-roadmap"] .origam-chip.roadmap-hero__badge')).toHaveCount(0)
    })

    test('audit a11y axe-core — 0 violation critical/serious', async ({ page }) => {
        const results = await new AxeBuilder({ page })
            .include('[data-cy="page-roadmap"]')
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
            .analyze()
        const critical = results.violations.filter(v => v.impact === 'critical' || v.impact === 'serious')
        if (critical.length > 0) {
            console.error('A11y violations:', JSON.stringify(critical.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.length })), null, 2))
        }
        expect(critical).toHaveLength(0)
    })
})
