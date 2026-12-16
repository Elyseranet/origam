import { expect, test } from '@playwright/test'

import { instance, openBench } from '../e2e-bench/_support/bench'

/**
 * Visual-regression net for `OrigamBtn`'s `variant` prop.
 *
 * WHY THIS SPEC EXISTS — see the VRT doc (Obsidian vault, Origam/Docs) for the full
 * writeup. Short version: ADR-005 (Obsidian vault, Origam/Décisions)
 * turns `variant` from a CSS class into a props preset. A renamed prop is
 * caught by the type-checker; a variant that silently stops painting is
 * not — nothing in the e2e specs asserted on a rendered screenshot before
 * this suite. This is the pilot: `OrigamBtn`, the highest-risk /
 * first-migrated component (7 `variant` values), and nothing else.
 * Widening to other `variant`-carrying components is a follow-up, not
 * bundled here — see the VRT doc "Scope" section for why.
 *
 * DETERMINISM — the scene below is served by the playground bench host
 * (`?bench=quiet`, #1727):
 *   - static props only, nothing driven after mount, so there is nothing to
 *     race against — we capture the resting render, never a
 *     post-interaction state.
 *   - no icons (no @mdi/font glyph to wait on), no loading state (no
 *     spinner animation), no hover/active (no transition to freeze mid-
 *     flight) — every button is captured at rest, on first paint.
 *   - a fixed `data-cy` per variant so each screenshot targets exactly
 *     one element, not a locator that might match a different node
 *     between runs.
 */

const BTN_VARIANTS = ['text', 'flat', 'elevated', 'tonal', 'outlined', 'plain', 'ghost'] as const

const MATRIX = instance('html:div', { 'data-cy': 'btn-variant-matrix', style: 'display: flex; gap: 12px; flex-wrap: wrap; align-items: center;' }, {
    id: 'matrix',
    children: {
        default: BTN_VARIANTS.map(variant =>
            instance('OrigamBtn', { variant, text: variant[0].toUpperCase() + variant.slice(1), 'data-cy': `btn-variant-${variant}` }, { id: `btn-${variant}` }))
    }
})

test.describe('OrigamBtn — variant visual regression', () => {
    test.beforeEach(async ({ page }) => {
        await openBench(page, MATRIX, true)

        const matrix = page.locator('[data-cy="btn-variant-matrix"]')
        await expect(matrix).toBeVisible({ timeout: 15000 })

        // Wait out web-font loading (Inter / fallback stack) before any
        // screenshot is taken — a font swap mid-suite would produce a
        // false-positive diff unrelated to the component under test.
        await matrix.evaluate(async () => {
            await document.fonts.ready
        })
    })

    for (const variant of BTN_VARIANTS) {
        test(`variant="${variant}" renders as the committed baseline`, async ({ page }) => {
            const btn = page.locator(`[data-cy="btn-variant-${variant}"]`)
            await expect(btn).toBeVisible({ timeout: 15000 })

            await expect(btn).toHaveScreenshot(`btn-variant-${variant}.png`, {
                animations: 'disabled',
                caret: 'hide'
            })
        })
    }
})
