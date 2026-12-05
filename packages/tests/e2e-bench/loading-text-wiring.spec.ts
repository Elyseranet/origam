import { expect, test } from '@playwright/test'
import { openBench } from './_support/bench'
import { loadScenes } from './_support/scenes'

/*
 * Migrated from `e2e/loading-text-wiring.spec.ts` (Histoire, #1727 L7a).
 *
 * Real-browser verdict for `loadingText` (Card, ExpansionPanel) and for the
 * `eager` + `loadingText` cascade (ExpansionPanels).
 *
 * The unit specs pin the wiring on a DOM ATTRIBUTE (`aria-label`), which
 * jsdom reports faithfully. This spec answers what jsdom cannot: that the
 * whole chain holds in a real browser — prop -> `<origam-progress>`'s
 * `label` -> `t()` -> `aria-label`, and, for the plural, through
 * `<origam-defaults-provider>` and the ADR-005 theme-props resolver.
 *
 * Scenes: Card "Prop — loadingText" (#21), ExpansionPanel "Prop — loadingText" (#11),
 * ExpansionPanels cascade (#13).
 */
const scene = loadScenes('loading-text-wiring')

test.describe('loadingText — the loading indicator announces what the prop names', () => {
    test('OrigamCard — default key vs custom key, side by side', async ({ page }) => {
        await openBench(page, scene('OrigamCard::21'))

        const loaders = page.locator('.origam-card__loader [aria-label]')

        await expect(loaders).toHaveCount(2, { timeout: 20000 })
        await expect(loaders.nth(0)).toHaveAttribute('aria-label', 'Loading...', { timeout: 10000 })
        await expect(loaders.nth(1)).toHaveAttribute('aria-label', 'Loading items...', { timeout: 10000 })
    })

    test('OrigamExpansionPanel — default key vs custom key, side by side', async ({ page }) => {
        await openBench(page, scene('OrigamExpansionPanel::11'))

        const loaders = page.locator('.origam-expansion-panel__loader [aria-label]')

        await expect(loaders).toHaveCount(2, { timeout: 20000 })
        await expect(loaders.nth(0)).toHaveAttribute('aria-label', 'Loading...', { timeout: 10000 })
        await expect(loaders.nth(1)).toHaveAttribute('aria-label', 'Loading items...', { timeout: 10000 })
    })
})

test.describe('OrigamExpansionPanels — eager & loadingText cascade to the panels', () => {
    test('the group loadingText labels a panel that sets none, and is overridable', async ({ page }) => {
        await openBench(page, scene('OrigamExpansionPanels::13'))

        const loaders = page.locator('.origam-expansion-panel__loader [aria-label]')

        await expect(loaders).toHaveCount(2, { timeout: 20000 })
        // Panel 1 inherits the group's key, panel 2 overrides it.
        await expect(loaders.nth(0)).toHaveAttribute('aria-label', 'Loading items...', { timeout: 10000 })
        await expect(loaders.nth(1)).toHaveAttribute('aria-label', 'Loading...', { timeout: 10000 })
    })

    test('the group eager renders both collapsed panel bodies', async ({ page }) => {
        await openBench(page, scene('OrigamExpansionPanels::13'))

        const panels = page.locator('[data-cy="panels-cascade"] .origam-expansion-panel')

        await expect(panels).toHaveCount(2, { timeout: 20000 })
        await expect(page.locator('.origam-expansion-panel-content__wrapper').first())
            .toContainText('rendered while the panel is collapsed', { timeout: 10000 })
    })
})
