import { expect, test } from '@playwright/test'
import { openBench } from './_support/bench'
import { loadScenes } from './_support/scenes'

/**
 * Migrated from `e2e/defaults-provider.spec.ts` (Histoire, #1727 L6). Each Variant the spec opened by title is a scene. Test bodies unchanged apart from the navigation.
 */

const scene = loadScenes('defaults-provider')

test.describe('OrigamDefaultsProvider', () => {
    test('Global defaults — buttons receive density from global defaults', async ({ page }) => {
        const sandbox = await openBench(page, scene('OrigamDefaultsProvider::Functional - defaults global'))
        await expect(sandbox.getByRole('button', { name: /Button A/i })).toBeVisible({ timeout: 5000 })
        await expect(sandbox.getByRole('button', { name: /Button B/i })).toBeVisible({ timeout: 5000 })
    })

    test('Component-level defaults — buttons receive injected color', async ({ page }) => {
        const sandbox = await openBench(page, scene('OrigamDefaultsProvider::Functional - defaults component-level'))
        await expect(sandbox.getByRole('button', { name: /Inherits primary/i })).toBeVisible({ timeout: 5000 })
    })

    test('Scoped — inner provider does not inherit outer defaults', async ({ page }) => {
        const sandbox = await openBench(page, scene('OrigamDefaultsProvider::Functional - scoped (no parent inheritance)'))
        await expect(sandbox.getByRole('button', { name: /Scoped: only danger/i })).toBeVisible({ timeout: 5000 })
    })

    test('Disabled — inner provider passes through outer defaults', async ({ page }) => {
        const sandbox = await openBench(page, scene('OrigamDefaultsProvider::Functional - disabled (pass-through)'))
        await expect(sandbox.getByRole('button', { name: /Outer default/i })).toBeVisible({ timeout: 5000 })
        await expect(sandbox.getByRole('button', { name: /Disabled provider/i })).toBeVisible({ timeout: 5000 })
    })

    test('Slot — default renders button from slot', async ({ page }) => {
        const sandbox = await openBench(page, scene('OrigamDefaultsProvider::Slots - Default'))
        await expect(sandbox.getByRole('button', { name: /Small from slot/i })).toBeVisible({ timeout: 5000 })
    })

    test('Playground — buttons render with injected defaults from controls', async ({ page }) => {
        const sandbox = await openBench(page, scene('OrigamDefaultsProvider::Default'))
        await expect(sandbox.getByRole('button', { name: /Button A/i })).toBeVisible({ timeout: 5000 })
        await expect(sandbox.getByRole('button', { name: /Button B/i })).toBeVisible({ timeout: 5000 })
        // The "explicit" button bypasses the provider defaults
        await expect(sandbox.getByRole('button', { name: /Button C/i })).toBeVisible({ timeout: 5000 })
    })
})
