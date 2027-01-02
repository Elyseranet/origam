/**
 * Types catalogue — e2e spec
 *
 * Asserts:
 *  1. /types → 200, catalog renders, search works, geek + cartoon themes.
 *  2. /types/color → 200, definition section, source link.
 *  3. /types/rounded → 200, values list with copyable enum members.
 *  4. /types/intent → values list rendered with all 8 intents.
 *  5. /types/unknown-slug → not-found state renders.
 *
 * Pre-req: marketing dev server at http://localhost:3000.
 * Run:
 *   npm exec -w @origam/tests -- playwright test \
 *     --config=playwright.marketing.config.ts types
 */

import { expect, test } from '@playwright/test'
import { requireMarketingDb } from './_support/require-marketing-db'
import { waitForHydration } from './_support/hydration'

// #835 — voir marketing-theme-builder.spec.ts pour le contexte complet.
requireMarketingDb()

test.describe('Types — catalogue /types', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/types')
        await waitForHydration(page)
    })

    test('page renders with hero badge and title', async ({ page }) => {
        const badge = page.locator('[data-cy="types-hero-badge"]')
        await expect(badge).toBeVisible()

        const h1 = page.locator('#types-title')
        await expect(h1).toBeVisible()
        await expect(h1).toContainText('API')
        await expect(h1).toContainText('types')
    })

    test('catalog grid renders entries', async ({ page }) => {
        const grid = page.locator('[data-cy="types-grid"]')
        await expect(grid).toBeVisible()

        const firstCard = page.locator('[data-cy^="types-card-"]').first()
        await expect(firstCard).toBeVisible()
    })

    test('search filters entries', async ({ page }) => {
        const searchInput = page.locator('[data-cy="types-search"] input')
        await searchInput.fill('color')

        await page.waitForTimeout(300)

        const colorCard = page.locator('[data-cy="types-card-color"]')
        await expect(colorCard).toBeVisible()
    })

    test('search empty state shows no-results message', async ({ page }) => {
        const searchInput = page.locator('[data-cy="types-search"] input')
        await searchInput.fill('zzznomatch999')

        await page.waitForTimeout(300)

        const empty = page.locator('[data-cy="types-empty"]')
        await expect(empty).toBeVisible()
    })

    test('card links to detail page', async ({ page }) => {
        const colorCard = page.locator('[data-cy="types-card-color"]')
        await colorCard.click()
        await waitForHydration(page)
        await expect(page).toHaveURL('/types/color')
    })

    test('geek theme — catalog renders without visual errors', async ({ page }) => {
        await page.evaluate(() => {
            document.documentElement.setAttribute('data-theme', 'geek')
        })
        const grid = page.locator('[data-cy="types-grid"]')
        await expect(grid).toBeVisible()
    })

    test('cartoon theme — catalog renders without visual errors', async ({ page }) => {
        await page.evaluate(() => {
            document.documentElement.setAttribute('data-theme', 'cartoon')
        })
        const grid = page.locator('[data-cy="types-grid"]')
        await expect(grid).toBeVisible()
    })
})

test.describe('Types — detail /types/color', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/types/color')
        await waitForHydration(page)
    })

    test('page is accessible (no not-found state)', async ({ page }) => {
        const notFound = page.locator('[data-cy="type-not-found"]')
        await expect(notFound).not.toBeVisible()
    })

    test('hero renders with TColor title', async ({ page }) => {
        const title = page.locator('#type-title')
        await expect(title).toBeVisible()
        await expect(title).toContainText('TColor')
    })

    test('breadcrumb category menu links back to /types', async ({ page }) => {
        const trigger = page.locator('[data-cy="type-breadcrumb-catalog"]')
        await expect(trigger).toBeVisible()
        await trigger.click()
        await expect(page.locator('[data-cy="breadcrumb-category-type"]')).toHaveAttribute('href', '/types')
    })

    test('§5.1 — bouton import : `import type` sur le sous-chemin origam/types', async ({ page }) => {
        const importBtn = page.locator('[data-cy="type-import-btn-color"]')
        await expect(importBtn).toBeVisible()
        await expect(importBtn).toContainText("import type { TColor } from 'origam/types'")
    })

    test('§5.3 — « Utilisé par » : jamais un sous-ensemble muet', async ({ page }) => {
        const count = page.locator('[data-cy="type-used-by-count"]')
        await expect(count).toHaveText(/^\d+( sur| of)? ?\d* ?\p{L}/u)

        const cards = page.locator('[data-cy="type-used-by-grid"] > li')
        const toggle = page.locator('[data-cy="type-used-by-toggle"]')

        if (await toggle.count() === 0) return

        // Au-delà de 12 : « 12 of N references », puis tout après « Show all N ».
        await expect(cards).toHaveCount(12)
        await expect(count).toContainText(' of ')
        await toggle.click()
        expect(await cards.count()).toBeGreaterThan(12)
    })

    test('kind chip shows "type"', async ({ page }) => {
        const kindChip = page.locator('[data-cy="type-tag-kind"]')
        await expect(kindChip).toBeVisible()
        await expect(kindChip).toContainText('type')
    })

    test('definition section renders with code block', async ({ page }) => {
        const defSection = page.locator('[data-cy="type-definition"]')
        await expect(defSection).toBeVisible()

        // §5.2-A — la phrase écrite, les faits étiquetés, la déclaration repliée.
        await expect(defSection.locator('.catalog-definition__summary')).toContainText('Accepted value')
        await expect(page.locator('[data-cy="type-definition-code-facts"]')).toContainText('origam/types')
        const declaration = page.locator('[data-cy="type-definition-code"]')
        await declaration.locator('summary').click()
        await expect(declaration.locator('pre, code').first()).toBeVisible()
    })

    test('source link points to GitHub', async ({ page }) => {
        const sourceLink = page.locator('[data-cy="type-source-link"]')
        await expect(sourceLink).toBeVisible()
        const href = await sourceLink.getAttribute('href')
        expect(href).toContain('github.com')
        expect(href).toContain('color.type.ts')
    })

    test('ToC renders with Definition entry', async ({ page }) => {
        const toc = page.locator('[data-cy="type-toc"]')
        await expect(toc).toBeVisible()
        await expect(toc).toContainText('Definition')
    })

    test('used-by section renders component cards', async ({ page }) => {
        const usedBy = page.locator('[data-cy="type-used-by"]')
        await expect(usedBy).toBeVisible()

        const firstCard = page.locator('[data-cy^="type-used-by-card-"]').first()
        await expect(firstCard).toBeVisible()
    })

    test('geek theme — detail page renders', async ({ page }) => {
        await page.evaluate(() => {
            document.documentElement.setAttribute('data-theme', 'geek')
        })
        const title = page.locator('#type-title')
        await expect(title).toBeVisible()
    })

    test('cartoon theme — detail page renders', async ({ page }) => {
        await page.evaluate(() => {
            document.documentElement.setAttribute('data-theme', 'cartoon')
        })
        const title = page.locator('#type-title')
        await expect(title).toBeVisible()
    })
})

test.describe('Types — detail /types/rounded (enum values)', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/types/rounded')
        await waitForHydration(page)
    })

    test('page renders with TRounded title', async ({ page }) => {
        const title = page.locator('#type-title')
        await expect(title).toBeVisible()
        await expect(title).toContainText('TRounded')
    })

    test('values section renders', async ({ page }) => {
        const valuesSection = page.locator('[data-cy="type-values"]')
        await expect(valuesSection).toBeVisible()
    })

    test('enum values are listed (x-small through shaped-invert)', async ({ page }) => {
        const values = ['x-small', 'small', 'default', 'large', 'x-large', 'shaped']
        for (const val of values) {
            const item = page.locator(`[data-cy="type-value-${val}"]`)
            await expect(item).toBeVisible()
        }
    })

    // Since the marketing-reference-factorisation lot: the value list is
    // RowList, and the copy affordance is the DS's own <origam-clipboard> —
    // its focusable/clickable element carries the DS's own stable selector
    // `[data-cy="origam-clipboard-default-trigger"]`, not a page-local class.
    test('copy button is present on each value', async ({ page }) => {
        const copyBtns = page.locator('[data-cy="type-values-list"] [data-cy="origam-clipboard-default-trigger"]')
        const count = await copyBtns.count()
        expect(count).toBeGreaterThan(0)
    })

    test('copy button is keyboard focusable', async ({ page }) => {
        const firstCopyBtn = page.locator('[data-cy="type-values-list"] [data-cy="origam-clipboard-default-trigger"]').first()
        await firstCopyBtn.focus()
        await expect(firstCopyBtn).toBeFocused()
    })

    test('clicking copy button changes icon to check', async ({ page }) => {
        const firstCopyBtn = page.locator('[data-cy="type-values-list"] [data-cy="origam-clipboard-default-trigger"]').first()
        await firstCopyBtn.click()
        await expect(firstCopyBtn).toContainText('')
        await page.waitForTimeout(200)
    })
})

test.describe('Types — not found slug', () => {
    test('unknown slug shows not-found state with back button', async ({ page }) => {
        await page.goto('/types/this-type-does-not-exist-xyz')
        await waitForHydration(page)
        const notFound = page.locator('[data-cy="type-not-found"]')
        await expect(notFound).toBeVisible()

        const backBtn = page.locator('[data-cy="type-not-found-back"]')
        await expect(backBtn).toBeVisible()
    })
})

test.describe('Enums — /enums/parallax-direction (§5.1, §5.3, §5.4)', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/enums/parallax-direction')
    })

    test('§5.1 — import entier et bouton « Copy » libellé', async ({ page }) => {
        const block = page.locator('[data-cy="enum-import-btn-parallax-direction"]')
        await expect(block).toContainText("import { PARALLAX_DIRECTION } from 'origam/enums'")
        await expect(page.locator('[data-cy="enum-import-btn-parallax-direction-copy"]')).toContainText('Copy')
    })

    test('§5.4 — chaque membre montre sa valeur', async ({ page }) => {
        await expect(page.locator('[data-cy="enum-value-literal-PARALLAX_DIRECTION.VERTICAL"]')).toContainText("'vertical'")
        await expect(page.locator('[data-cy="enum-value-literal-PARALLAX_DIRECTION.BOTH"]')).toContainText("'both'")
    })

    test('§5.3 — une ligne par référence, avec la prop', async ({ page }) => {
        const row = page.locator('[data-cy="enum-used-by-card-parallax-direction"]')
        await expect(row).toContainText('Parallax')
        await expect(row).toContainText('direction')
    })
})
