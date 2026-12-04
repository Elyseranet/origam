/**
 * wireframe.spec.ts — marketing site e2e
 *
 * Asserts the /wireframe page:
 *  1. Route returns 200 (page mounts without crash).
 *  2. No uncaught console errors.
 *  3. Hero section is present with correct aria-labelledby.
 *  4. Gallery = mosaïque du catalogue (#1648) : 6 tuiles carré/horizontal/vertical tirées d'une graine serveur.
 *  5. Chaque aperçu vivant (vrais composants Origam) est posé sur la planche de sa tuile.
 *  6. Les composants utilisés forment une ligne mono, plus de chips.
 *  7. CTA section is present with action buttons.
 *  8. Page renders correctly under the geek theme.
 *  9. Page renders correctly under the cartoon theme.
 * 10. A11y: no critical/serious axe-core violations.
 *
 * Prerequisites: marketing dev server at http://localhost:3000.
 * Run:
 *   pnpm -F @origam/tests playwright test \
 *     --config=playwright.marketing.config.ts wireframe
 */

import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { waitForHydration } from './_support/hydration'

const ROUTE = '/wireframe'
const LAYOUT_IDS = ['dashboard', 'settings', 'auth', 'list-detail', 'pricing', 'landing']

/** Formats que chaque mise en page peut porter (`WIREFRAMES[].shapes`) : le tirage en choisit un, jamais `square`. */
const ALLOWED_SHAPES: Record<string, string[]> = {
    'dashboard': ['horizontal'],
    'settings': ['vertical', 'horizontal'],
    'auth': ['vertical'],
    'list-detail': ['horizontal', 'vertical'],
    'pricing': ['horizontal', 'vertical'],
    'landing': ['horizontal', 'vertical']
}

test.describe('Wireframe page — /wireframe', () => {
    const consoleErrors: string[] = []

    test.beforeEach(async ({ page }) => {
        consoleErrors.length = 0

        page.on('console', msg => {
            if (msg.type() === 'error') {
                consoleErrors.push(msg.text())
            }
        })

        await page.goto(ROUTE)
        await waitForHydration(page)
    })

    test('route /wireframe répond 200 (page chargée)', async ({ page }) => {
        await expect(page).toHaveURL(new RegExp('/wireframe'))
        const heading = page.locator('#wireframe-title')
        await expect(heading).toBeVisible()
    })

    test('aucune erreur console', async () => {
        expect(
            consoleErrors,
            `Erreurs console trouvées :\n${consoleErrors.join('\n')}`
        ).toHaveLength(0)
    })

    test('en-tête commun présent, famille catalogue, h1 relié', async ({ page }) => {
        const hero = page.locator('[data-cy="enso-page-header"]')
        await expect(hero).toBeVisible()
        await expect(hero).toHaveAttribute('data-category', 'catalog')

        const title = page.locator('#wireframe-title')
        await expect(title).toBeVisible()
        await expect(title).toContainText('Wireframes')
        await expect(title).toContainText('with origam.')
    })

    test('badge hero visible avec le bon texte', async ({ page }) => {
        const badge = page.locator('[data-cy="wireframe-hero-badge"]')
        await expect(badge).toBeVisible()
        await expect(badge).toContainText('6 layouts')
    })

    test('la galerie est la mosaïque du catalogue, avec ses 6 tuiles', async ({ page }) => {
        const gallery = page.locator('[data-cy="wireframe-gallery"]')
        await expect(gallery).toBeVisible()

        const grid = page.locator('[data-cy="wireframe-grid"]')
        await expect(grid).toHaveClass(/catalog-mosaic/)

        for (const id of LAYOUT_IDS) {
            await expect(page.locator(`[data-cy="wireframe-card-${id}"]`)).toBeVisible({ timeout: 8000 })
        }
    })

    test('chaque tuile porte un format tiré parmi ceux de sa mise en page, jamais carré', async ({ page }) => {
        for (const id of LAYOUT_IDS) {
            const shape = await page.locator(`[data-cy="wireframe-card-${id}"]`).getAttribute('data-shape')
            expect(ALLOWED_SHAPES[id], `Tuile « ${id} » : format « ${shape} » hors de ${ALLOWED_SHAPES[id]}`).toContain(shape)
        }
    })

    test('chaque aperçu vivant est posé sur la planche de sa tuile et rend de vrais composants Origam', async ({ page }) => {
        for (const id of LAYOUT_IDS) {
            const preview = page.locator(`[data-cy="wireframe-card-${id}"] .catalog-tile__plate [data-cy="wireframe-preview-${id}"]`)
            await expect(preview).toBeVisible({ timeout: 8000 })
            await expect(preview.locator('[class*="origam-skeleton"]').first()).toBeVisible()
        }
    })

    test('le Tableau de bord est mis en avant (pastel + cerisier de la tuile d\'air), les autres non', async ({ page }) => {
        const dashboard = page.locator('[data-cy="wireframe-card-dashboard"]')
        await expect(dashboard).toHaveAttribute('data-featured', 'true')
        await expect(dashboard.locator('.catalog-air.catalog-air--lavande.catalog-air--t1')).toBeVisible()

        for (const id of LAYOUT_IDS.filter(other => other !== 'dashboard')) {
            await expect(page.locator(`[data-cy="wireframe-card-${id}"]`)).not.toHaveAttribute('data-featured', /.*/)
        }
    })

    for (const [label, width, height, mode] of [['1440 clair', 1440, 900, 'light'], ['1440 sombre', 1440, 900, 'dark'], ['390 clair', 390, 844, 'light']] as const) {
        test(`${label} : chaque aperçu tient entier dans sa planche, sans être rogné`, async ({ page }) => {
            await page.setViewportSize({ width, height })
            await page.goto(ROUTE)
            await page.evaluate(m => document.documentElement.setAttribute('data-mode', m), mode)
            await page.waitForLoadState('networkidle')

            for (const id of LAYOUT_IDS) {
                const preview = page.locator(`[data-cy="wireframe-preview-${id}"]`)
                await expect(preview).toBeVisible({ timeout: 8000 })

                const measure = () => preview.evaluate((el) => {
                    const canvas = el.querySelector('.wireframe-preview__canvas') as HTMLElement
                    const outer = el.getBoundingClientRect()
                    const inner = canvas.getBoundingClientRect()

                    return Math.min(inner.left - outer.left, inner.top - outer.top, outer.right - inner.right, outer.bottom - inner.bottom)
                })

                await expect.poll(measure, { message: `${id} ${label} : l'aperçu dépasse de sa planche`, timeout: 5000 }).toBeGreaterThanOrEqual(-1)
            }
        })
    }

    test('les composants utilisés sont une ligne mono de la tuile, sans chips', async ({ page }) => {
        for (const id of LAYOUT_IDS) {
            const tile = page.locator(`[data-cy="wireframe-card-${id}"]`)
            await expect(tile.locator('.catalog-tile__line')).toContainText('Origam')
            await expect(tile.locator('.catalog-tile__body .origam-chip')).toHaveCount(0)
        }
    })

    test('une mise en page n\'a pas de fiche : son nom n\'est pas un lien', async ({ page }) => {
        for (const id of LAYOUT_IDS) {
            const tile = page.locator(`[data-cy="wireframe-card-${id}"]`)
            await expect(tile.locator('h3')).not.toBeEmpty()
            await expect(tile.locator('a')).toHaveCount(0)
        }
    })

    test('390 px : une colonne, aucun débordement horizontal, aperçus visibles', async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 })
        await page.reload()
        await page.waitForLoadState('networkidle')

        await expect(page.locator('[data-cy="wireframe-grid"]')).toHaveAttribute('data-columns', '1')

        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
        expect(overflow).toBeLessThanOrEqual(0)

        for (const id of LAYOUT_IDS) {
            await expect(page.locator(`[data-cy="wireframe-preview-${id}"]`)).toBeVisible({ timeout: 8000 })
            await expect(page.locator(`[data-cy="wireframe-card-${id}"]`)).toHaveAttribute('data-shape', 'vertical')
        }
    })

    test('wireframes visibles sous le thème geek', async ({ page }) => {
        await page.evaluate(() => {
            document.documentElement.setAttribute('data-theme', 'geek')
        })
        await page.waitForTimeout(200)

        const gallery = page.locator('[data-cy="wireframe-gallery"]')
        await expect(gallery).toBeVisible()

        const firstCard = page.locator(`[data-cy="wireframe-card-${LAYOUT_IDS[0]}"]`)
        await expect(firstCard).toBeVisible()

        await page.screenshot({
            path: './e2e/.results-marketing/wireframe-geek.png',
            fullPage: false
        })
    })

    test('wireframes visibles sous le thème cartoon', async ({ page }) => {
        await page.evaluate(() => {
            document.documentElement.setAttribute('data-theme', 'cartoon')
        })
        await page.waitForTimeout(200)

        const gallery = page.locator('[data-cy="wireframe-gallery"]')
        await expect(gallery).toBeVisible()

        const firstCard = page.locator(`[data-cy="wireframe-card-${LAYOUT_IDS[0]}"]`)
        await expect(firstCard).toBeVisible()

        await page.screenshot({
            path: './e2e/.results-marketing/wireframe-cartoon.png',
            fullPage: false
        })
    })

    test('a11y sombre — pas de violation de contraste sur la page', async ({ page }) => {
        await page.evaluate(() => document.documentElement.setAttribute('data-mode', 'dark'))
        await page.waitForTimeout(300)

        const results = await new AxeBuilder({ page })
            .include('[data-cy="page-wireframe"]')
            .withRules(['color-contrast'])
            .analyze()

        expect(
            results.violations,
            results.violations.map(v => `  ${v.id}: ${v.nodes.map(n => n.target.join(' ')).join(' | ')}`).join('\n')
        ).toHaveLength(0)
    })

    test('a11y — pas de violation critique/sérieuse sur la page', async ({ page }) => {
        const results = await new AxeBuilder({ page })
            .include('[data-cy="page-wireframe"]')
            .analyze()

        const critical = results.violations.filter(
            v => v.impact === 'critical' || v.impact === 'serious'
        )

        expect(
            critical,
            `Violations a11y critiques/sérieuses :\n` +
            critical.map(v => `  [${v.impact}] ${v.id}: ${v.description}`).join('\n')
        ).toHaveLength(0)
    })
})
