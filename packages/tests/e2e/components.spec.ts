/**
 * components — spec e2e (DS-first)
 *
 * Vérifie que /components et /components/{slug} fonctionnent correctement :
 * - /components charge sans erreur JS console
 * - /components affiche des OrigamCard cliquables vers /components/*
 * - /components/btn charge avec Props OrigamTable non vide
 * - /components/btn affiche la section composants liés (BtnGroup/BtnToggle)
 * - Zéro HTML brut interdit (pas de h1..h6, ul/li natifs au niveau page)
 * - Audit a11y axe-core : 0 violation critical/serious (exclusion .origam-code__code)
 *
 * Run :
 *   pnpm exec playwright test components.spec.ts \
 *     --config=playwright.marketing.config.ts
 *   (depuis packages/tests/)
 */

import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.describe('/components — catalogue', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/components')
        await page.waitForLoadState('networkidle')
    })

    test('la page se charge avec status 200 et sans erreur JS console', async ({ page }) => {
        const errors: string[] = []
        page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })
        await page.goto('/components')
        await page.waitForLoadState('networkidle')
        const critical = errors.filter(e =>
            !e.includes('favicon') && !e.includes('DevTools') && !e.includes('404')
        )
        expect(critical).toHaveLength(0)

        await expect(page.locator('[data-cy="page-components"]')).toBeVisible()
    })

    test('le h1 hero est rendu par OrigamTitle (.origam-title)', async ({ page }) => {
        const heroTitle = page.locator('#components-title')
        await expect(heroTitle).toBeVisible()
        await expect(heroTitle).toHaveClass(/origam-title/)
    })

    test("l'eyebrow de l'en-tête est visible (section Fonctionnalités)", async ({ page }) => {
        await expect(page.locator('[data-cy="components-hero-badge"]')).toBeVisible()
    })

    test('les cards de composants sont des OrigamCard et ont un lien vers /components/*', async ({ page }) => {
        const cardLinks = page.locator('[data-cy^="components-card-"]')
        const count = await cardLinks.count()
        expect(count).toBeGreaterThan(10)

        const firstCardLink = cardLinks.first()
        await expect(firstCardLink).toHaveClass(/origam-card/)

        const href = await firstCardLink.evaluate((el) => (el as HTMLAnchorElement).href)
        expect(href).toMatch(/\/components\/[a-z]/)
    })

    test('le catalogue est groupé par catégorie avec des OrigamTitle h2', async ({ page }) => {
        const categoryTitles = page.locator('.catalog-group__title')
        const count = await categoryTitles.count()
        expect(count).toBeGreaterThanOrEqual(5)
        for (let i = 0; i < count; i++) {
            await expect(categoryTitles.nth(i)).toHaveClass(/origam-title/)
        }
    })

    test('la grid de composants est présente dans chaque catégorie', async ({ page }) => {
        const grids = page.locator('.catalog-group__grid')
        const count = await grids.count()
        expect(count).toBeGreaterThanOrEqual(5)
    })

    test('les chips famille sont des OrigamChip sur les composants avec famille', async ({ page }) => {
        const familyChips = page.locator('[data-cy^="components-card-"] .origam-chip')
        const count = await familyChips.count()
        expect(count).toBeGreaterThan(0)
        for (let i = 0; i < Math.min(count, 5); i++) {
            await expect(familyChips.nth(i)).toHaveClass(/origam-chip/)
        }
    })

    test('audit a11y axe-core /components — 0 violation critical/serious', async ({ page }) => {
        const results = await new AxeBuilder({ page })
            .include('[data-cy="page-components"]')
            .exclude('.origam-code__code')
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
            .analyze()
        const critical = results.violations.filter(v =>
            v.impact === 'critical' || v.impact === 'serious'
        )
        if (critical.length > 0) {
            console.error('A11y violations:', JSON.stringify(critical.map(v => ({
                id: v.id,
                impact: v.impact,
                description: v.description,
                nodes: v.nodes.length
            })), null, 2))
        }
        expect(critical).toHaveLength(0)
    })
})

test.describe('/components/btn — page détail', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/components/btn')
        await page.waitForLoadState('networkidle')
        await page.waitForTimeout(500)
    })

    test('la page se charge sans erreur JS console', async ({ page }) => {
        const errors: string[] = []
        page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })
        await page.goto('/components/btn')
        await page.waitForLoadState('networkidle')
        await page.waitForTimeout(500)
        const critical = errors.filter(e =>
            !e.includes('favicon') && !e.includes('DevTools') && !e.includes('404')
        )
        expect(critical).toHaveLength(0)
    })

    test('le titre hero contient OrigamTitle avec le nom du composant', async ({ page }) => {
        const heroTitle = page.locator('#component-title')
        await expect(heroTitle).toBeVisible()
        await expect(heroTitle).toHaveClass(/origam-title/)
        const text = await heroTitle.textContent()
        expect(text?.trim().toLowerCase()).toContain('btn')
    })

    test('le hero affiche le bouton import copier du composant', async ({ page }) => {
        const importBtn = page.locator('[data-cy="component-import-btn-btn"]')
        await expect(importBtn).toBeVisible()
        const text = await importBtn.textContent()
        expect(text).toContain('OrigamBtn')
    })

    test('la prop-list Props est non vide (dl > .prop-list__item)', async ({ page }) => {
        const propsSection = page.locator('[data-cy="component-props"]')
        await expect(propsSection).toBeVisible()

        const propList = page.locator('[data-cy="component-props-table"]')
        await expect(propList).toBeVisible()

        const propRows = propList.locator('.prop-list__item')
        const count = await propRows.count()
        expect(count).toBeGreaterThan(5)
    })

    test('§4.2 — les props sont rangées par groupe, les non documentées repliées en une ligne', async ({ page }) => {
        const groups = page.locator('[data-cy^="prop-group-"]')
        expect(await groups.count()).toBeGreaterThanOrEqual(5)

        // Le premier groupe est ouvert, les autres repliés : la page ne s'ouvre pas sur 107 lignes.
        await expect(page.locator('[data-cy="prop-group-color"] .prop-list__item').first()).toBeVisible()
        await expect(page.locator('[data-cy="prop-group-border"] .prop-list__item').first()).toBeHidden()

        // `rounded*` : une prop documentée, les autres nommées dans un seul repli au lieu de « Not documented yet » répété.
        const shape = page.locator('[data-cy="prop-group-shape"]')
        await shape.getByRole('button').first().click()
        await expect(shape.locator('[data-cy="prop-row-rounded"]')).toBeVisible()
        await expect(shape.locator('.prop-list__undocumented')).toHaveCount(0)
        await expect(shape.locator('[data-cy="prop-row-undocumented"]')).toBeVisible()
        await expect(shape.locator('[data-cy="prop-row-roundedTopLeft"]')).toBeAttached()
    })

    test('la prop-list Emits est présente et non vide', async ({ page }) => {
        const emitsList = page.locator('[data-cy="component-emits-table"]')
        await expect(emitsList).toBeVisible()

        const emitRows = emitsList.locator('.prop-list__item')
        const count = await emitRows.count()
        expect(count).toBeGreaterThanOrEqual(1)
    })

    test('la prop-list Slots est présente et non vide', async ({ page }) => {
        const slotsList = page.locator('[data-cy="component-slots-table"]')
        await expect(slotsList).toBeVisible()

        const slotRows = slotsList.locator('.prop-list__item')
        const count = await slotRows.count()
        expect(count).toBeGreaterThanOrEqual(1)
    })

    test('la section Anatomy est présente avec SVG + légende property-list', async ({ page }) => {
        const anatomySection = page.locator('[data-cy="component-anatomy"]')
        await expect(anatomySection).toBeVisible()

        const anatomySvg = anatomySection.locator('svg[role="img"]')
        await expect(anatomySvg).toBeVisible()

        const legendList = page.locator('[data-cy="component-anatomy-table"]')
        await expect(legendList).toBeVisible()
        const items = legendList.locator('.component-anatomy__legend-item')
        const count = await items.count()
        expect(count).toBeGreaterThanOrEqual(4)
    })

    test('la prop-list Exposed Members est présente et liste defineExpose()', async ({ page }) => {
        const exposedSection = page.locator('[data-cy="component-exposed"]')
        await expect(exposedSection).toBeVisible()

        const exposedList = page.locator('[data-cy="component-exposed-table"]')
        await expect(exposedList).toBeVisible()

        const rows = exposedList.locator('.exposed-list__item')
        const count = await rows.count()
        expect(count).toBeGreaterThanOrEqual(1)

        // §4.4 — une seule liste : chaque membre montre son NOM et un badge de nature.
        const names = await exposedList.locator('.exposed-list__name').allTextContents()
        expect(names).toHaveLength(count)
        for (const name of names) expect(name.trim()).not.toBe('')
        await expect(exposedList.locator('.exposed-list__kind')).toHaveCount(count)

        // Une méthode s'écrit avec ses paramètres ; la signature longue passe à la ligne, elle ne déborde pas.
        await expect(exposedList.locator('[data-cy="exposed-row-filterProps"] .exposed-list__name')).toHaveText('filterProps(props, exclude?)')
        await expect(exposedList.locator('[data-cy="exposed-row-filterProps"] .exposed-list__kind')).toHaveAttribute('data-kind', 'method')
        expect(await exposedList.evaluate(list => list.scrollWidth <= list.clientWidth)).toBe(true)
    })

    test('§4.3 — focus d’une zone de slot : la zone s’allume sur le schéma et dans la légende', async ({ page }) => {
        const zone = page.locator('[data-cy="slot-zone-prepend"]')
        await expect(zone).toBeVisible()

        await zone.focus()
        await expect(page.locator('[data-cy="component-slots-schema"] circle.is-zone-active').first()).toBeAttached()
        await expect(page.locator('.component-anatomy__legend-item--active')).toHaveCount(1)

        await zone.blur()
        await expect(page.locator('.component-anatomy__legend-item--active')).toHaveCount(0)
    })

    test('§4.5 + §4.6 — une seule bande « Personnaliser » : jeton en titre, variable CSS en détail', async ({ page }) => {
        // Les deux anciennes bandes n'existent plus.
        await expect(page.locator('[data-cy="component-css-vars"], [data-cy="component-tokens"], [data-cy="component-style"]')).toHaveCount(0)

        const band = page.locator('[data-cy="component-customize"]')
        await expect(band).toBeVisible()

        const list = page.locator('[data-cy="component-customize-list"]')
        const rows = list.locator('.customize-list__item')
        expect(await rows.count()).toBeGreaterThanOrEqual(5)

        // Chaque ligne : un titre (chemin de jeton ou nom pointé) et la variable CSS dessous, jamais la variable en titre.
        const titles = await list.locator('.customize-list__title').allTextContents()
        for (const title of titles) expect(title.trim()).not.toMatch(/^--origam-/)
        for (const cssVar of await list.locator('.customize-list__css-var code').allTextContents()) expect(cssVar.trim()).toMatch(/^--origam-btn/)

        // Une variable dont le défaut est un jeton est titrée par son chemin ; l'aperçu applique la variable elle-même.
        const background = list.locator('[data-cy="customize-row-btn---background-color"]')
        await expect(background.locator('.customize-list__title')).toHaveText('color.action.secondary.bg')
        const preview = background.locator('.customize-list__preview--color')
        await expect(preview).toBeVisible()
        expect(await preview.evaluate(el => getComputedStyle(el).backgroundColor)).not.toBe('rgba(0, 0, 0, 0)')

        // Une seule syntaxe de défaut : le littéral n'apparaît que pour un défaut littéral.
        await expect(list.locator('[data-cy="customize-row-btn---height"] .customize-list__default code')).toHaveText('36px')
        await expect(background.locator('.customize-list__default code')).toHaveCount(0)

        // Doublons : une variable n'apparaît qu'une fois, qu'elle vienne des variables ou des jetons.
        const names = await list.locator('.customize-list__css-var code').allTextContents()
        expect(new Set(names).size).toBe(names.length)
    })

    test('la section Accessibility est présente avec rôles ARIA et navigation clavier', async ({ page }) => {
        const a11ySection = page.locator('[data-cy="component-a11y"]')
        await expect(a11ySection).toBeVisible()

        const roleChips = a11ySection.locator('.component-a11y__role-chip')
        const chipCount = await roleChips.count()
        expect(chipCount).toBeGreaterThanOrEqual(1)
    })

    /*
     * #1145 — le playground de la fiche est le MOTEUR de `@origam/playground`
     * (et non plus `ComponentLivePreview` + des contrôles maison) : on lit le
     * rendu de l'instance et le panneau Code du moteur. Le détail (thème,
     * sous-parties, overlays, Theme Builder) vit dans
     * `marketing-playground-host.spec.ts`.
     */
    test('le playground est présent et une édition atteint le rendu et le code', async ({ page }) => {
        const playgroundSection = page.locator('[data-cy="component-playground"]')
        await expect(playgroundSection).toBeVisible()

        const engine = page.locator('[data-cy="component-playground-engine"]')
        await expect(engine).toBeVisible({ timeout: 30_000 })

        const instance = engine.locator('.pg-preview__stage [data-cy="playground-preview-instance"]').first()
        await expect(instance).toBeVisible()
        await expect(instance).toHaveClass(/origam-btn/)
        await expect(instance).not.toHaveClass(/origam-btn--variant-tonal/)

        await engine.locator('[data-cy="playground-dock-handle"]').click()
        const code = engine.locator('[data-cy="playground-code"] code')
        await expect(code).toContainText('<origam-btn')
        const initialCodeText = await code.textContent()

        await engine.locator('[data-cy="playground-control-input-variant"]').click()
        await page.getByRole('option', { name: 'tonal', exact: true }).click()
        await expect(instance).toHaveClass(/origam-btn--variant-tonal/)
        await expect(code).not.toHaveText(initialCodeText ?? '')
    })

    test('la section Composants liés contient BtnGroup et BtnToggle', async ({ page }) => {
        const familySection = page.locator('[data-cy="component-family"]')
        await expect(familySection).toBeVisible()

        const btnGroupLink = page.locator('[data-cy="component-family-card-btn-group"]')
        await expect(btnGroupLink).toBeVisible()
        await expect(btnGroupLink.locator('.origam-card').first()).toHaveClass(/origam-card/)

        const btnToggleLink = page.locator('[data-cy="component-family-card-btn-toggle"]')
        await expect(btnToggleLink).toBeVisible()
        await expect(btnToggleLink.locator('.origam-card').first()).toHaveClass(/origam-card/)
    })

    test('les cards famille ont un href vers /components/{slug}', async ({ page }) => {
        const btnGroupLink = page.locator('[data-cy="component-family-card-btn-group"]')
        await expect(btnGroupLink).toBeVisible()
        const btnGroupCard = btnGroupLink.locator('.origam-card').first()
        await expect(btnGroupCard).toHaveClass(/origam-card/)
        const href = await btnGroupLink.evaluate((el) => (el as HTMLAnchorElement).href)
        expect(href).toContain('/components/btn-group')
    })

    test('la section Examples est présente avec OrigamCode', async ({ page }) => {
        const examplesSection = page.locator('[data-cy="component-examples"]')
        await expect(examplesSection).toBeVisible()

        const codeBlocks = examplesSection.locator('.origam-code')
        const count = await codeBlocks.count()
        expect(count).toBeGreaterThanOrEqual(1)
    })

    test('le maillon "Components" du fil d\'Ariane est un menu de catégorie dont l\'entree courante renvoie vers /components', async ({ page }) => {
        const trigger = page.locator('[data-cy="component-breadcrumb-catalog"]')
        await expect(trigger).toBeVisible()
        await trigger.click()
        const current = page.locator('[data-cy="breadcrumb-category-component"]')
        await expect(current).toBeVisible()
        expect(await current.getAttribute('href')).toBe('/components')
    })

    test('le sommaire liste les bandes de la fiche', async ({ page }) => {
        const toc = page.locator('[data-cy="component-toc"]')
        await expect(toc).toBeVisible()

        const tocLinks = toc.locator('[data-cy="component-toc-link"]')
        const count = await tocLinks.count()
        expect(count).toBeGreaterThanOrEqual(7)

        const labels = await tocLinks.allTextContents()
        const normalized = labels.map(l => l.trim().toLowerCase())
        for (const band of ['structure', 'api', 'customize', 'accessibility', 'try it', 'usage']) {
            expect(normalized, band).toContain(band)
        }
    })

    test('audit a11y axe-core /components/btn — 0 violation critical/serious', async ({ page }) => {
        const results = await new AxeBuilder({ page })
            .include(`[data-cy="page-component-btn"]`)
            .exclude('.origam-code__code')
            .exclude('[data-cy="component-playground"]')
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
            .analyze()
        const critical = results.violations.filter(v =>
            v.impact === 'critical' || v.impact === 'serious'
        )
        if (critical.length > 0) {
            console.error('A11y violations:', JSON.stringify(critical.map(v => ({
                id: v.id,
                impact: v.impact,
                description: v.description,
                nodes: v.nodes.length
            })), null, 2))
        }
        expect(critical).toHaveLength(0)
    })
})

test.describe('/components/btn-group — page sous-composant', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/components/btn-group')
        await page.waitForLoadState('networkidle')
        await page.waitForTimeout(500)
    })

    test('la page se charge avec le nom BtnGroup', async ({ page }) => {
        await expect(page.locator('[data-cy="page-component-btn-group"]')).toBeVisible()
        const heroTitle = page.locator('#component-title')
        await expect(heroTitle).toBeVisible()
        const text = await heroTitle.textContent()
        expect(text?.trim().toLowerCase()).toContain('btngroup')
    })

    test('le lien breadcrumb parent pointe vers /components/btn', async ({ page }) => {
        const parentLink = page.locator('[data-cy="component-breadcrumb-parent-btn"]')
        await expect(parentLink).toBeVisible()
        const href = await parentLink.getAttribute('href')
        expect(href).toBe('/components/btn')
    })
})

test.describe('/components/unknown-slug — fallback 404', () => {
    test('la page affiche le fallback not-found sans crash', async ({ page }) => {
        await page.goto('/components/this-slug-does-not-exist-xyz')
        await page.waitForLoadState('networkidle')

        const notFound = page.locator('[data-cy="component-not-found"]')
        await expect(notFound).toBeVisible()

        const backBtn = page.locator('[data-cy="component-not-found-back"]')
        await expect(backBtn).toBeVisible()
        await expect(backBtn).toHaveClass(/origam-btn/)
    })
})
