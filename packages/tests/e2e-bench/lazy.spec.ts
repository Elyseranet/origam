import { expect, test } from '@playwright/test'
import { benchEvents, instance, openBench } from './_support/bench'
import { loadScenes } from './_support/scenes'

/**
 * Migrated from `e2e/lazy.spec.ts` (Histoire, #1727 L7a).
 * The two Variants driven by a parent-owned `modelValue` and a real Btn
 * (`Prop — modelValue (controlled)`, `Slot — default`) are bench test components.
 */
const scene = loadScenes('lazy')

test.describe('OrigamLazy', () => {
    test('Basic — scroll to reveal variant renders wrapper', async ({ page }) => {
        await openBench(page, scene('OrigamLazy::Prop — height (scroll to reveal)'))
        await expect(page.locator('.origam-lazy').first()).toBeAttached({ timeout: 5000 })
    })

    test('Intersection reveals the content on its own, no modelValue needed (#1205)', async ({ page }) => {
        await openBench(page, scene('OrigamLazy::Prop — height (scroll to reveal)'))

        await expect(page.getByText('Lazy content revealed!')).toBeVisible({ timeout: 5000 })
        await expect(page.locator('.origam-lazy').first()).not.toHaveAttribute('aria-busy', 'true')
    })

    test('Controlled (v-model) — content hidden initially, shown after toggle', async ({ page }) => {
        await openBench(page, instance('test:LazyControlled'))
        await expect(page.locator('.origam-lazy').first()).toBeAttached({ timeout: 5000 })

        // Click toggle button to reveal content
        await page.getByRole('button', { name: /toggle/i }).click()
        await expect(page.getByText(/Content is visible: true/)).toBeVisible({ timeout: 5000 })
    })

    test('With intersection options variant — wrapper renders', async ({ page }) => {
        await openBench(page, scene('OrigamLazy::Prop — options (intersection margin)'))
        await expect(page.locator('.origam-lazy').first()).toBeAttached({ timeout: 5000 })
    })

    test('Slot — default renders custom slot content when revealed', async ({ page }) => {
        await openBench(page, instance('test:LazySlotReveal'))

        // Click "Reveal" button to show content
        await page.getByRole('button', { name: /reveal/i }).click()
        await expect(page.locator('.origam-lazy').first()).toBeAttached({ timeout: 5000 })
        await expect(page.getByText('Custom slot content revealed!')).toBeVisible({ timeout: 5000 })
    })

    test('Emit — update:modelValue variant renders lazy wrapper and fires update:modelValue on reveal', async ({ page }) => {
        await openBench(page, scene('OrigamLazy::Events - update:modelValue'))
        await expect(page.locator('.origam-lazy').first()).toBeAttached({ timeout: 5000 })
        await expect(page.getByText('Lazy emit fired!')).toBeVisible({ timeout: 5000 })
        await expect(benchEvents(page).filter({ hasText: 'update:modelValue' }).first()).toBeAttached()
    })

    test('Playground — lazy wrapper renders with configurable height', async ({ page }) => {
        await openBench(page, scene('OrigamLazy::Default'))
        await expect(page.locator('.origam-lazy').first()).toBeAttached({ timeout: 5000 })
    })
})
