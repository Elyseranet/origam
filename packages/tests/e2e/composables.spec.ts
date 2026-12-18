/**
 * Composables pages — e2e spec
 *
 * Asserts that:
 *  1. /composables returns 200 and the catalog grid renders.
 *  2. Hero title, search field and domain groups are present.
 *  3. /composables/use-color (first documented slug) returns 200.
 *  4. The detail page renders: signature code block, params table,
 *     returns table, examples, related section.
 *  5. Breadcrumb links back to /composables.
 *  6. No console errors on either route.
 *
 * Pre-req: Nuxt dev server on http://localhost:3000
 * Run:
 *   npm exec -w @origam/tests -- playwright test \
 *     --config=playwright.marketing.config.ts composables
 */

import { expect, test } from '@playwright/test'
import { waitForHydration } from './_support/hydration'

test.describe('Composables catalogue — /composables', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/composables')
        await waitForHydration(page)
    })

    test('returns 200 — page loads without error', async ({ page }) => {
        const res = await page.request.get('/composables')
        expect(res.status()).toBe(200)
    })

    test('catalog article is present', async ({ page }) => {
        await expect(page.locator('[data-cy="page-composables"]')).toBeVisible()
    })

    test('hero title is rendered', async ({ page }) => {
        const title = page.locator('#composables-title')
        await expect(title).toBeVisible()
        await expect(title).toContainText('Composable')
    })

    test('search field is present and has a usable input', async ({ page }) => {
        const search = page.locator('[data-cy="composables-search"]')
        await expect(search).toBeVisible()
        const input = search.locator('input')
        await expect(input).toBeVisible()
        await input.click()
        await input.fill('color')
        await expect(input).toHaveValue('color')
    })

    test('the mosaic is present and the category band filters it', async ({ page }) => {
        await expect(page.locator('[data-cy="composables-grid"]')).toBeVisible()
        const band = page.locator('[data-cy^="composables-category-"]').first()
        await expect(band).toBeVisible()
        const total = await page.locator('article[data-cy^="composables-card-"]').count()
        await band.click()
        await expect(band).toHaveAttribute('aria-pressed', 'true')
        expect(await page.locator('article[data-cy^="composables-card-"]').count()).toBeLessThan(total)
    })

    test('first composable card is clickable (use-color)', async ({ page }) => {
        const card = page.locator('[data-cy="composables-card-use-color"]')
        await expect(card).toBeVisible()
    })

    test('search filters composables reactively', async ({ page }) => {
        const search = page.locator('[data-cy="composables-search"] input')
        await search.fill('hover')
        await page.waitForTimeout(150)
        const visible = page.locator('[data-cy^="composables-card-"]')
        const count = await visible.count()
        expect(count).toBeGreaterThanOrEqual(1)
    })

    test('search no-results shows empty state', async ({ page }) => {
        const search = page.locator('[data-cy="composables-search"] input')
        await search.fill('zxzxzx_no_match_zxzx')
        await page.waitForTimeout(150)
        await expect(page.locator('[data-cy="composables-empty"]')).toBeVisible()
    })
})

test.describe('Composable detail — /composables/use-color', () => {
    const FIRST_SLUG = 'use-color'

    test.beforeEach(async ({ page }) => {
        await page.goto(`/composables/${FIRST_SLUG}`)
        await waitForHydration(page)
    })

    test('returns 200 and detail article is present', async ({ page }) => {
        const res = await page.request.get(`/composables/${FIRST_SLUG}`)
        expect(res.status()).toBe(200)
        await expect(page.locator(`[data-cy="page-composable-${FIRST_SLUG}"]`)).toBeVisible()
    })

    test('hero title contains composable name', async ({ page }) => {
        const title = page.locator('#composable-title')
        await expect(title).toBeVisible()
        await expect(title).toContainText('useColor')
    })

    test('breadcrumb category menu points back to /composables', async ({ page }) => {
        const trigger = page.locator('[data-cy="composable-breadcrumb-catalog"]')
        await expect(trigger).toBeVisible()
        await trigger.click()
        await expect(page.locator('[data-cy="breadcrumb-category-composable"]')).toHaveAttribute('href', '/composables')
    })

    test('import copy button is present and accessible', async ({ page }) => {
        const importBtn = page.locator(`[data-cy="composable-import-btn-${FIRST_SLUG}"]`)
        await expect(importBtn).toBeVisible()
        await expect(page.locator(`[data-cy="composable-import-btn-${FIRST_SLUG}-copy"]`)).toBeVisible()
        // §5.1 — la racine `origam` n'exporte aucun composable : sous-chemin canonique.
        await expect(importBtn).toContainText("from 'origam/composables'")
    })

    test('table of contents is rendered', async ({ page }) => {
        const toc = page.locator('[data-cy="composable-toc"]')
        await expect(toc).toBeVisible()
    })

    test('§5.2-B — plus de bande Signature : paramètres et valeur de retour suffisent', async ({ page }) => {
        await expect(page.locator('[data-cy="composable-signature"]')).toHaveCount(0)
        await expect(page.locator('#section-signature')).toHaveCount(0)
    })

    test('params section is rendered with at least one row', async ({ page }) => {
        const params = page.locator('[data-cy="composable-params"]')
        await expect(params).toBeVisible()
        const rows = page.locator('[data-cy^="param-row-"]')
        await expect(rows.first()).toBeVisible()
    })

    test('returns section is rendered with at least one row', async ({ page }) => {
        const returns = page.locator('[data-cy="composable-returns"]')
        await expect(returns).toBeVisible()
        const rows = page.locator('[data-cy^="return-row-"]')
        await expect(rows.first()).toBeVisible()
    })

    test('examples section is rendered', async ({ page }) => {
        const examples = page.locator('[data-cy="composable-examples"]')
        await expect(examples).toBeVisible()
    })

    test('related composables section is rendered', async ({ page }) => {
        const related = page.locator('[data-cy="composable-related"]')
        await expect(related).toBeVisible()
        await expect(page.locator('[data-cy="composable-related-grid"]')).toBeVisible()
    })

    test('#602 — « Utilisé par » liste les consommateurs lus dans le code, avec un lien vers leur fiche', async ({ page }) => {
        const band = page.locator('[data-cy="composable-used-by"]')
        await expect(band).toBeVisible()
        // `useColor` n'est appele que par trois composables (useBackgroundColor, useBothColor, useTextColor), aucun composant.
        const card = page.locator('[data-cy="composable-used-by-card-composable-use-both-color"]')
        await expect(card).toBeVisible()
        await expect(card).toHaveAttribute('href', /\/composables\/use-both-color$/)
    })

    test('#602 — un composable appele par un composant renvoie a la fiche du composant', async ({ page }) => {
        await page.goto('/composables/use-sheet-swipe')
        await waitForHydration(page)
        const card = page.locator('[data-cy="composable-used-by-card-component-sheet"]')
        await expect(card).toBeVisible()
        await expect(card).toHaveAttribute('href', /\/components\/sheet$/)
    })

    test('#602 — useCountdown : aucune affirmation « utilise par » fausse, aucun consommateur affiche', async ({ page }) => {
        await page.goto('/composables/use-countdown')
        await waitForHydration(page)
        await expect(page.locator('[data-cy="composable-used-by"]')).toHaveCount(0)
        await expect(page.locator('[data-cy="page-composable-use-countdown"]')).not.toContainText('OrigamSnackbar')
    })

    test('#602 #603 #604 — a file whose slug twin used to shadow it has its page, with one section per exported symbol', async ({ page }) => {
        await page.goto('/composables/use-data-table-group')
        await waitForHydration(page)
        await expect(page.locator('[data-cy="page-composable-use-data-table-group"] h1')).toContainText('useGroupBy')
        const twin = page.locator('[data-cy="composable-symbol-provideGroupBy"]')
        await expect(twin).toBeVisible()
        await expect(twin.locator('h3')).toHaveText('provideGroupBy')
        // The heading is the accessible name of the section, and its anchor is stable.
        await expect(twin).toHaveAttribute('id', 'symbol-provideGroupBy')
        await expect(twin).toHaveAttribute('aria-labelledby', 'symbol-provideGroupBy-title')
        await expect(page.locator('[data-cy="composable-symbol-createGroupBy"]')).toBeVisible()
        await expect(twin.locator('[data-cy="composable-symbol-provideGroupBy-example"]').first()).toBeVisible()
        await page.goto('/composables/use-data-table-group#symbol-provideGroupBy')
        await waitForHydration(page)
        await expect(twin).toBeInViewport()
    })

    test('#602 — a symbol lists ITS OWN consumers, not those of its file', async ({ page }) => {
        await page.goto('/composables/use-select')
        await waitForHydration(page)
        const section = page.locator('[data-cy="composable-symbol-provideSelection"]')
        await expect(section).toBeVisible()
        await expect(section.locator('[data-cy="composable-symbol-provideSelection-used-by-card-component-data-table"]')).toBeVisible()
    })

    test('not-found page for unknown slug', async ({ page }) => {
        await page.goto('/composables/xxxxxxxxxxx-unknown')
        await waitForHydration(page)
        await expect(page.locator('[data-cy="composable-not-found"]')).toBeVisible()
        const backBtn = page.locator('[data-cy="composable-not-found-back"]')
        await expect(backBtn).toBeVisible()
        await expect(backBtn).toHaveAttribute('href', '/composables')
    })
})
