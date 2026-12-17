/**
 * HomeLibrary e2e spec (#1517, lot 4B) — the 7 category cards open the REAL
 * catalogue category they stand for (`/components?categorie=…`, the list opens already filtered).
 *
 * Requires `<home-library>` to be mounted on the home page.
 *
 *   npm exec -w @origam/tests -- playwright test \
 *     --config=playwright.marketing.config.ts home-library.spec.ts
 */

import { expect, test } from '@playwright/test'

// @ts-expect-error script .mjs sans déclaration de types
import { measure } from '../../marketing/scripts/generate-build-stats.mjs'

const BASE = process.env.MARKETING_BASE_URL ?? 'http://localhost:3000'

const CARDS: Array<[string, string]> = [
    ['forms', 'Form & Input'],
    ['navigation', 'Navigation'],
    ['data', 'Data Display'],
    ['charts', 'Data Visualization'],
    ['feedback', 'Feedback & Status'],
    ['overlays', 'Overlay & Surface'],
    ['layout', 'Layout & Structure']
]

test.describe('HomeLibrary section', () => {
    test('renders 7 category cards under a single h2', async ({ page }) => {
        await page.goto(BASE, { waitUntil: 'domcontentloaded' })
        const section = page.locator('section#library')
        await expect(section).toBeVisible()
        await expect(section.locator('h2')).toHaveCount(1)
        await expect(section.locator('[data-cy^="library-card-"]')).toHaveCount(7)
    })

    test('#1545 — la légende « Graphiques » porte le nombre de types mesuré au build', async ({ page }) => {
        await page.goto(BASE, { waitUntil: 'domcontentloaded' })
        await expect(page.locator('[data-cy="library-card-charts"] .home-library__hint'))
            .toHaveText(`${ measure().chartTypes } types, from line to heatmap`)
    })

    for (const [key, category] of CARDS) {
        test(`card "${key}" opens the catalogue filtered on "${category}"`, async ({ page }) => {
            await page.goto(BASE, { waitUntil: 'domcontentloaded' })
            await page.locator(`[data-cy="library-card-${key}"]`).click()
            await page.waitForURL(/\/components\?categorie=/)

            const pressed = page.locator(`[data-cy="components-category-${category}"]`)
            await expect(pressed).toHaveAttribute('aria-pressed', 'true')
            await expect(pressed).toContainText(category)
            await expect(page.locator('[data-cy^="components-card-"]').first()).toBeVisible()
        })
    }
})
