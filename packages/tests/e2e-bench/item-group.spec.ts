import { expect, test, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * Regression spec — `OrigamItemGroup` + `OrigamItem` are origam's generic,
 * renderless selection primitives (Vuetify `v-item-group` / `v-item`
 * equivalent). The components impose no visual; consumers paint each option via
 * the `<OrigamItem>` slot scope `{ isSelected, toggle, select, value, disabled,
 * selectedClass }`.
 *
 * Each test verifies one selection-mode contract end-to-end by clicking a card
 * and asserting the v-model + class state shifts (fixture cards Small / Medium /
 * Large, model starts at `'m'`).
 *
 * Migrated from `e2e/item-group.spec.ts` (#1727, L7b): the scoped slot lives in
 * the `test:ItemGroupPlans` fixture; the `Multiple` / `Mandatory` HstCheckboxes
 * and the `Selected Class` HstText of `Functional` become `setProps`.
 */
const open = async (page: Page, props: Record<string, unknown> = {}) => {
    await openBench(page, instance('test:ItemGroupPlans', props, { id: 'group' }))
    await expect(page.locator('.ig-card').first()).toBeVisible()
}

const cardByLabel = (page: Page, label: string) => page.locator('.ig-card').filter({ hasText: label })

test.describe('OrigamItemGroup — Default (single selection)', () => {
    test('initial selection shows one active card', async ({ page }) => {
        await open(page)
        const active = page.locator('.ig-card--active')
        await expect(active.first()).toBeVisible()
        await expect(active).toHaveCount(1)
    })

    test('clicking another card shifts the active state', async ({ page }) => {
        await open(page, { multiple: false, mandatory: false })

        // fixture init: 'm' (Medium) is selected. Click Large.
        await cardByLabel(page, 'Large').click()

        await expect(page.locator('.ig-status')).toContainText('l')
        await expect(page.locator('.ig-card--active')).toHaveCount(1)
    })
})

test.describe('OrigamItemGroup — Multiple', () => {
    test('clicking adds to the array', async ({ page }) => {
        await open(page)
        await setProps(page, 'group', { multiple: true })

        // 'm' (Medium) selected. Click Small to add it.
        await cardByLabel(page, 'Small').click()

        await expect(page.locator('.ig-card--active')).toHaveCount(2)
        const status = await page.locator('.ig-status').textContent()
        expect(status).toContain('m')
        expect(status).toContain('s')
    })

    test('clicking a selected item removes it from the array', async ({ page }) => {
        await open(page)
        await setProps(page, 'group', { multiple: true })

        // Click 'Medium' (already active) → removed.
        await cardByLabel(page, 'Medium').click()

        await expect(page.locator('.ig-status')).toContainText('[]')
        await expect(page.locator('.ig-card--active')).toHaveCount(0)
    })
})

test.describe('OrigamItemGroup — Mandatory', () => {
    test('clicking the active item does NOT deselect it', async ({ page }) => {
        await open(page)
        await setProps(page, 'group', { mandatory: true })

        // 'm' (Medium) active. Click the SAME Medium card.
        await cardByLabel(page, 'Medium').click()

        // Still exactly one active.
        await expect(page.locator('.ig-card--active')).toHaveCount(1)
        await expect(page.locator('.ig-status')).toContainText('"m"')
    })
})

test.describe('OrigamItemGroup — Custom selectedClass', () => {
    test('the custom class lands on active items in addition to the default origam-item--selected', async ({ page }) => {
        await open(page)
        await setProps(page, 'group', { selectedClass: 'my-custom-active' })

        // 'm' (Medium) active. The custom class lands on the <OrigamItem> root
        // (via `useGroupItem`'s selectedClass) that wraps the active card.
        await expect(page.locator('.my-custom-active')).not.toHaveCount(0)
    })
})
