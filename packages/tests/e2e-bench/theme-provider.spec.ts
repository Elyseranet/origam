import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { loadScenes } from './_support/scenes'

/**
 * Migrated from `e2e/theme-provider.spec.ts` (Histoire, #1727 L6). Each Variant opened by title is a scene; `Prop — mode (auto under a brand)` needs a `<style>` element, so it goes through the `test:ThemeProviderAutoBrand` fixture. Test bodies unchanged apart from the navigation.
 */

const scene = loadScenes('theme-provider')

test.describe('OrigamThemeProvider', () => {
    test('Light theme variant — wrapper has data-theme="light"', async ({ page }) => {
        const sandbox = await openBench(page, scene('OrigamThemeProvider::Prop — theme (light)'))
        await expect(sandbox.locator('[data-theme="light"]').first()).toBeAttached({ timeout: 5000 })
    })

    test('Dark theme variant — wrapper has data-theme="dark"', async ({ page }) => {
        const sandbox = await openBench(page, scene('OrigamThemeProvider::Prop — theme (dark)'))
        await expect(sandbox.locator('[data-theme="dark"]').first()).toBeAttached({ timeout: 5000 })
    })

    test('Mode (light) variant — wrapper has data-mode="light"', async ({ page }) => {
        const sandbox = await openBench(page, scene('OrigamThemeProvider::Prop — mode (light)'))
        await expect(sandbox.locator('[data-mode="light"]').first()).toBeAttached({ timeout: 5000 })
    })

    test('Mode (dark) variant — wrapper has data-mode="dark"', async ({ page }) => {
        const sandbox = await openBench(page, scene('OrigamThemeProvider::Prop — mode (dark)'))
        await expect(sandbox.locator('[data-mode="dark"]').first()).toBeAttached({ timeout: 5000 })
    })

    test('theme + mode variant — wrapper carries both data-theme and data-mode', async ({ page }) => {
        const sandbox = await openBench(page, scene('OrigamThemeProvider::Prop — theme + mode'))
        const wrapper = sandbox.locator('.origam-theme-provider').first()
        await expect(wrapper).toBeAttached({ timeout: 5000 })
        expect(await wrapper.getAttribute('data-theme')).toBe('brand-a')
        expect(await wrapper.getAttribute('data-mode')).toBe('dark')
    })

    test('Auto (inherits from ancestor) — no data-theme attribute is rendered', async ({ page }) => {
        const sandbox = await openBench(page, scene('OrigamThemeProvider::Prop — theme (auto)'))
        // With theme='auto', no data-theme attribute should be emitted
        const wrapper = sandbox.locator('.origam-theme-provider').first()
        await expect(wrapper).toBeAttached({ timeout: 5000 })
        const attr = await wrapper.getAttribute('data-theme')
        expect(attr).toBeNull()
    })

    test('Nested providers — both light and dark data-theme attributes coexist', async ({ page }) => {
        const sandbox = await openBench(page, scene('OrigamThemeProvider::Prop — nested providers'))
        await expect(sandbox.locator('[data-theme="light"]').first()).toBeAttached({ timeout: 5000 })
        await expect(sandbox.locator('[data-theme="dark"]').first()).toBeAttached({ timeout: 5000 })
    })

    test('Tag variant — wrapper renders as the specified tag', async ({ page }) => {
        const sandbox = await openBench(page, scene('OrigamThemeProvider::Prop — tag'))
        // Default tag in this variant is 'section'
        await expect(sandbox.locator('section.origam-theme-provider').first()).toBeAttached({ timeout: 5000 })
    })

    test('Slot — default renders button from slot', async ({ page }) => {
        const sandbox = await openBench(page, scene('OrigamThemeProvider::Slots - Default'))
        await expect(sandbox.getByRole('button', { name: /From default slot/i })).toBeVisible({ timeout: 5000 })
    })

    test('Playground — theme switcher applies correct data-theme', async ({ page }) => {
        const sandbox = await openBench(page, scene('OrigamThemeProvider::Default'))
        // Default is 'light'
        await expect(sandbox.locator('[data-theme="light"]').first()).toBeAttached({ timeout: 5000 })
        await expect(sandbox.getByRole('button', { name: /Themed button/i })).toBeVisible({ timeout: 5000 })
    })

    /**
     * #1696 -- under a BRAND, `mode="auto"` must follow the ancestor's mode.
     * A brand block redeclares the token set on the provider element; without
     * `data-mode` on that same element its dark variant cannot match. The brand
     * block is declared by the Variant itself, so it is in the document at parse.
     */
    test('#1696 -- mode="auto" under a brand follows the dark ancestor', async ({ page }) => {
        const sandbox = await openBench(page, [instance('test:ThemeProviderAutoBrand', {}, { id: 'brand' })])
        const auto = sandbox.locator('[data-cy="auto-mode-brand"]')
        const light = sandbox.locator('[data-cy="light-mode-brand"]')
        await expect(auto).toBeAttached({ timeout: 5000 })

        const ink = (l: typeof auto) => l.evaluate(el => getComputedStyle(el).getPropertyValue('--origam-color__text---primary').trim())

        await expect(auto).toHaveAttribute('data-mode', 'dark')
        expect(await ink(auto), 'auto follows the dark ancestor').toBe('rgb(240, 240, 240)')
        // negative control: an explicit mode still wins over the ancestor
        await expect(light).toHaveAttribute('data-mode', 'light')
        expect(await ink(light)).toBe('rgb(27, 17, 39)')
    })

    /**
     * #1910 -- a provider given only `mode` (no `theme`) under a brand ancestor
     * keeps the brand: same rendering as its explicit `theme` + `mode` twin.
     * The brand is emitted by the real `themeToCss`, one named theme per mode,
     * and its `components` block resolves through `ORIGAM_THEME_DEFAULTS_KEY`.
     * The probed prop is `size`: the resolver patches only keys known at
     * `beforeCreate` (registered themes), and the bench registers `origamTheme`
     * alone, which names `size` for `origam-btn`.
     */
    for (const [mode, bg, radius, size] of [
        ['dark', 'rgb(10, 60, 30)', '10px', 'large'],
        ['light', 'rgb(200, 220, 240)', '3px', 'x-small']
    ] as const) {
        test(`#1910 -- mode="${mode}" without theme keeps the inherited brand`, async ({ page }) => {
            const sandbox = await openBench(page, [instance('test:ThemeProviderModeOnlyBrand', {}, { id: 'brand' })])
            const modeOnly = sandbox.locator(`[data-cy="mode-only-${mode}"]`)
            const explicit = sandbox.locator(`[data-cy="explicit-${mode}"]`)
            await expect(modeOnly).toBeAttached({ timeout: 5000 })

            await expect.soft(modeOnly).toHaveAttribute('data-theme', 'brand-1910')
            await expect.soft(modeOnly).toHaveAttribute('data-mode', mode)

            const paint = (l: typeof modeOnly) => l.locator('.origam-btn').evaluate(el => {
                const cs = getComputedStyle(el)
                return { token: cs.getPropertyValue('--origam-btn---background-color').trim(), bg: cs.backgroundColor, radius: cs.borderTopLeftRadius, classes: el.className }
            })
            const got = await paint(modeOnly)
            const want = await paint(explicit)
            expect(want.bg, 'control: the explicit twin paints the brand').toBe(bg)
            expect.soft(got.token, 'the brand token reaches the sub-tree').toBe(bg)
            expect.soft(got.bg).toBe(bg)
            expect.soft(got.radius).toBe(radius)
            expect.soft(want.radius).toBe(radius)
            expect.soft(want.classes, 'control').toContain(`origam-btn--size-${size}`)
            expect.soft(got.classes, 'brand components props apply in the sub-tree').toContain(`origam-btn--size-${size}`)
        })
    }
})
