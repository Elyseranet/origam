import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * issue #444 — no dedicated spec existed for <OrigamLoader> at all
 * (btn-loader-debug.spec.ts tests OrigamBtn's INTERNAL loader, never
 * references .origam-loader or this story). Written alongside the fix per the
 * "test-as-you-build" rule.
 *
 * Migrated from `e2e/loader.spec.ts` (#1727, L7b): one scene per Variant, the
 * `Loading Text` HstText and `Fullscreen` HstCheckbox of `Functional` become
 * `setProps` on the mounted instance, the `Slots - Loader` template becomes a
 * `slotTexts` entry.
 */
const FUNCTIONAL = instance('OrigamLoader', { loading: true, tag: 'span', fullscreen: false, 'data-cy': 'loader-functional' }, { id: 'loader', slotContent: 'Idle content' })

test.describe('OrigamLoader', () => {
    test('Design — renders the default indeterminate spinner while loading', async ({ page }) => {
        await openBench(page, instance('OrigamLoader', { loading: true, color: 'primary', 'data-cy': 'loader-design' }, { id: 'loader', slotContent: 'Idle content' }))

        const loader = page.locator('[data-cy="loader-design"]')
        await expect(loader).toBeVisible()
        await expect(loader.locator('.origam-loader__progress')).toBeVisible()
        await expect(loader).toHaveAttribute('aria-busy', 'true')
    })

    // #444 — loadingText was declared and documented, read nowhere: the
    // aria-label never changed no matter what a consumer passed.
    test('Functional — loadingText sets the aria-label (default key, then a custom key)', async ({ page }) => {
        await openBench(page, FUNCTIONAL)

        const loader = page.locator('[data-cy="loader-functional"]')
        await expect(loader).toBeVisible()
        await expect(loader).toHaveAttribute('aria-label', 'Loading...')

        await setProps(page, 'loader', { loadingText: 'origam.data_iterator.loading_text' })

        await expect(loader).toHaveAttribute('aria-label', 'Loading items...')
    })

    // #444 — the SCSS `&--fullscreen` block (5 tokens) had no prop, no
    // mechanism anywhere to reach it. Now a real, testable toggle.
    test('Functional — fullscreen toggles the origam-loader--fullscreen class', async ({ page }) => {
        await openBench(page, FUNCTIONAL)

        const loader = page.locator('[data-cy="loader-functional"]')
        await expect(loader).toBeVisible()
        await expect(loader).not.toHaveClass(/origam-loader--fullscreen/)

        await setProps(page, 'loader', { fullscreen: true })

        await expect(loader).toHaveClass(/origam-loader--fullscreen/)
    })

    test('Slots - Default — idle content renders when not loading', async ({ page }) => {
        await openBench(page, instance('OrigamLoader', { 'data-cy': 'loader-slot-default' }, { id: 'loader', slotContent: 'Custom idle content' }))

        const loader = page.locator('[data-cy="loader-slot-default"]')
        await expect(loader).toBeVisible()
        await expect(loader).toContainText('Custom idle content')
        await expect(loader.locator('.origam-loader__progress')).toHaveCount(0)
    })

    test('Slots - Loader — custom loader content replaces the default spinner', async ({ page }) => {
        await openBench(page, instance('OrigamLoader', { loading: true, 'data-cy': 'loader-slot-loader' }, { id: 'loader', slotTexts: { loader: 'Loading, please wait...' } }))

        const loader = page.locator('[data-cy="loader-slot-loader"]')
        await expect(loader).toBeVisible()
        await expect(loader).toContainText('Loading, please wait...')
        await expect(loader.locator('.origam-loader__progress')).toHaveCount(0)
    })

    test('Playground — all controls render', async ({ page }) => {
        await openBench(page, instance('OrigamLoader', { loading: true, color: 'primary', tag: 'span', fullscreen: false, 'data-cy': 'loader-playground' }, { id: 'loader', slotContent: 'Idle content' }))

        await expect(page.locator('[data-cy="loader-playground"]')).toBeVisible()
    })
})
