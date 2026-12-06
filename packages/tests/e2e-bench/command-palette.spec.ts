import { expect, test, type Page } from '@playwright/test'
import { openFixture } from './_support/fixture'

const VARIANTS: Record<string, string> = {
    'Default': 'CommandPaletteDefault',
    'Events - select': 'CommandPaletteEventsSelect',
    'Prop - attach': 'CommandPalettePropAttach',
    'Prop - filter': 'CommandPalettePropFilter',
    'Prop - icons (SVG)': 'CommandPalettePropIconsSVG',
    'Slots - Loading': 'CommandPaletteSlotsLoading',
    'Slots - Search icon': 'CommandPaletteSlotsSearchIcon',
}

const openVariant = (page: Page, variant: string) => openFixture(page, VARIANTS[variant])

const sandboxOf = (page: Page) => page


/**
 * OrigamCommandPalette — runtime probes for every prop / Variant
 * exposed by the story. Each block targets one orthogonal facet:
 *
 *   - Hotkey: presses ⌘K / Ctrl+K and expects the palette to open
 *     even though the trigger button was never clicked.
 *   - v-model: the playground variant flips `state.open` on the
 *     trigger button — the palette must mount/unmount accordingly.
 *   - Fuzzy: typing "set" must surface "Set theme" / "Settings"
 *     while typing "zzzz" must show the empty-state slot.
 *   - Keyboard navigation: ArrowDown moves the `aria-activedescendant`,
 *     Enter fires `select`, Esc closes (when `closeOnEscape`).
 *   - closeOnBackdrop: clicking the backdrop closes the palette.
 *   - ARIA: the input has `role="combobox"`, the list has
 *     `role="listbox"`, items have `role="option"`, dialog has
 *     `role="dialog"` + `aria-modal="true"`.
 *
 * Histoire iframes render the sandbox under
 * `iframe[src*="__sandbox"]` — same convention as every other origam
 * spec. The palette teleports to `document.body`, so locators that
 * scope through the sandbox iframe still find it because the iframe
 * IS the document body of the sandbox.
 *
 * Story realignment (canonical Design/Functional/Events/Slots structure):
 * NO `data-cy` attribute exists anywhere in OrigamCommandPalette.story.vue
 * (verified by reading the file) — every trigger button and the palette
 * itself are targeted by role/text instead. The old "Prop — groups" and
 * "Prop — kbd display" Variants have no dedicated replacement, but the
 * underlying behaviour they exercised is still present: GROUPS_FIXTURE
 * (3 distinct groups) is the fixture used by "Events - select" (among
 * others), and PLAYGROUND_COMMANDS (kbd hints on several commands) is the
 * fixture used by "Default"/"Functional" — re-targeted to those rather than
 * invented.
 */


test.describe('OrigamCommandPalette — Default (open via trigger / v-model)', () => {
    test('opens when the trigger button is clicked', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)

        await sandbox.getByRole('button', { name: 'Open palette', exact: true }).click()

        const dialog = sandbox.locator('[role="dialog"]')
        await expect(dialog).toBeVisible({ timeout: 4000 })
        await expect(dialog).toHaveAttribute('aria-modal', 'true')
    })

    test('input has role="combobox" and the list has role="listbox"', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)
        await sandbox.getByRole('button', { name: 'Open palette', exact: true }).click()

        const combobox = sandbox.locator('input[role="combobox"]')
        await expect(combobox).toBeVisible({ timeout: 4000 })

        const listbox = sandbox.locator('[role="listbox"]')
        await expect(listbox).toBeVisible()
    })

    test('every command renders with role="option"', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)
        await sandbox.getByRole('button', { name: 'Open palette', exact: true }).click()

        const options = sandbox.locator('[role="option"]')
        await expect.poll(async () => await options.count(), { timeout: 4000 }).toBeGreaterThan(0)
    })
})

test.describe('OrigamCommandPalette — global hotkey', () => {
    // Not a title-drift fix: `useHotkey` (packages/ds/src/composables/Commons/hotkey.composable.ts)
    // detects macOS via `navigator.userAgent.includes('Macintosh')`. Playwright's
    // Chromium device profile spoofs a Windows UA regardless of the host OS
    // (verified empirically: `navigator.userAgent` reports "Windows NT 10.0"
    // even when run on this macOS machine) — so `isMac` is always `false` in
    // this test harness, and the composable expects `ctrlKey` (not `metaKey`)
    // for BOTH registered combos (`['meta','k']` and `['ctrl','k']` normalise
    // to the same expectation when `isMac` is false). `Control+K` is the
    // combination that actually reaches the handler here.
    test('Control+K opens the palette globally', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)

        // Click somewhere neutral first to make sure the sandbox iframe
        // owns the keyboard focus. `.story-shell` (the Variant's own root
        // wrapper) is used instead of `<body>` — a bare `<body>` locator
        // isn't naturally focusable and a press doesn't reliably land inside
        // the iframe's execution context from it.
        const shell = sandbox.locator('.story-shell')
        await shell.click()

        // useHotkey attaches its listener on `window` of the sandbox iframe —
        // page.keyboard.press() dispatches into the top-level frame and never
        // reaches that listener. We must dispatch inside the iframe by pressing
        // on a locator that belongs to the sandbox frame.
        await shell.press('Control+K')

        await expect(sandbox.locator('[role="dialog"]')).toBeVisible({ timeout: 4000 })
    })
})

test.describe('OrigamCommandPalette — fuzzy search', () => {
    test('typing "set" surfaces commands matching "set" / "settings"', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)

        await sandbox.getByRole('button', { name: 'Open palette', exact: true }).click()

        const combobox = sandbox.locator('input[role="combobox"]')
        await combobox.fill('set')

        const options = sandbox.locator('[role="option"]')
        await expect.poll(async () => await options.count(), { timeout: 4000 }).toBeGreaterThan(0)

        // At least one option mentions "settings" or "set theme".
        const labels = await options.allInnerTexts()
        const matched = labels.some(t => /set/i.test(t))
        expect(matched).toBe(true)
    })

    test('typing a query that matches nothing shows the empty state', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)

        await sandbox.getByRole('button', { name: 'Open palette', exact: true }).click()

        const combobox = sandbox.locator('input[role="combobox"]')
        await combobox.fill('zzzz')

        const empty = sandbox.locator('.origam-command-palette__empty')
        await expect(empty).toBeVisible({ timeout: 4000 })

        const options = sandbox.locator('[role="option"]')
        await expect.poll(async () => await options.count(), { timeout: 2000 }).toBe(0)
    })
})

test.describe('OrigamCommandPalette — keyboard navigation', () => {
    test('ArrowDown moves the active descendant', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)

        await sandbox.getByRole('button', { name: 'Open palette', exact: true }).click()

        const combobox = sandbox.locator('input[role="combobox"]')
        await expect(combobox).toBeFocused({ timeout: 4000 })

        const firstActive = await combobox.getAttribute('aria-activedescendant')
        await combobox.press('ArrowDown')
        const secondActive = await combobox.getAttribute('aria-activedescendant')

        expect(secondActive).not.toBe(firstActive)
    })

    test('Escape closes the palette when closeOnEscape is true', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)

        await sandbox.getByRole('button', { name: 'Open palette', exact: true }).click()

        const dialog = sandbox.locator('[role="dialog"]')
        await expect(dialog).toBeVisible({ timeout: 4000 })

        await sandbox.locator('input[role="combobox"]').press('Escape')

        await expect(dialog).toBeHidden({ timeout: 4000 })
    })

    test('Enter fires `select` and closes the palette (closeOnSelect default)', async ({ page }) => {
        await openVariant(page, 'Events - select')
        const sandbox = sandboxOf(page)

        await sandbox.getByRole('button', { name: 'Open palette', exact: true }).click()

        const combobox = sandbox.locator('input[role="combobox"]')
        await expect(combobox).toBeFocused({ timeout: 4000 })

        await combobox.press('Enter')

        const counter = sandbox.locator('.story-status')
        await expect(counter).toContainText(/select fired:\s*1/, { timeout: 4000 })

        const dialog = sandbox.locator('[role="dialog"]')
        await expect(dialog).toBeHidden({ timeout: 4000 })
    })
})

test.describe('OrigamCommandPalette — backdrop', () => {
    test('clicking the backdrop closes the palette when closeOnBackdrop is true', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)

        await sandbox.getByRole('button', { name: 'Open palette', exact: true }).click()

        const dialog = sandbox.locator('[role="dialog"]')
        await expect(dialog).toBeVisible({ timeout: 4000 })

        // Click the overlay root — `@click.self` only fires when the
        // click target IS the root (not a descendant).
        const backdrop = sandbox.locator('.origam-command-palette').first()
        await backdrop.click({ position: { x: 10, y: 10 } })

        await expect(dialog).toBeHidden({ timeout: 4000 })
    })
})

test.describe('OrigamCommandPalette — Prop: attach (#attach-harmonisation)', () => {
    test('attach="#selector" teleports the dialog as a descendant of that target, not document.body', async ({ page }) => {
        await openVariant(page, 'Prop - attach')
        const sandbox = sandboxOf(page)

        await sandbox.getByRole('button', { name: 'Open (attach to local target)', exact: true }).click()

        const palette = sandbox.locator('[data-cy="command-palette-attached"]')
        await expect(palette).toBeVisible({ timeout: 4000 })

        // useTeleport inserts a `.origam-overlay-container` directly inside
        // the resolved target and teleports into THAT container — so the
        // grandparent (not the immediate parent) is the resolved target.
        const grandparentId = await palette.evaluate((el) => el.parentElement?.parentElement?.id)
        expect(grandparentId).toBe('command-palette-attach-target')

        const grandparentTag = await palette.evaluate((el) => el.parentElement?.parentElement?.tagName)
        expect(grandparentTag).not.toBe('BODY')
    })

    test('the local target element actually contains the teleported node', async ({ page }) => {
        await openVariant(page, 'Prop - attach')
        const sandbox = sandboxOf(page)

        await sandbox.getByRole('button', { name: 'Open (attach to local target)', exact: true }).click()

        const target = sandbox.locator('#command-palette-attach-target')
        await expect(target).toBeVisible({ timeout: 4000 })

        const containsPalette = await target.evaluate((el) => el.querySelector('.origam-command-palette') !== null)
        expect(containsPalette).toBe(true)
    })

    test('default (unset) attach teleports to document.body, not the local target — negative control', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)

        await sandbox.getByRole('button', { name: 'Open palette', exact: true }).click()

        const dialog = sandbox.locator('[role="dialog"]').first()
        await expect(dialog).toBeVisible({ timeout: 4000 })

        // `useTeleport` inserts a `.origam-overlay-container` directly
        // inside the resolved target and teleports the backdrop root into
        // THAT container — so the GRANDPARENT (not the immediate parent)
        // is the resolved target, here the default `document.body`.
        const backdropRoot = sandbox.locator('.origam-command-palette').first()
        const grandparentTag = await backdropRoot.evaluate((el) => el.parentElement?.parentElement?.tagName)
        expect(grandparentTag).toBe('BODY')
    })
})

// Story realignment: neither "Prop — groups" nor "Prop — kbd display" has a
// dedicated replacement Variant, but the underlying fixtures they exercised
// are still used elsewhere in the story — re-targeted rather than invented
// (see file header note).
test.describe('OrigamCommandPalette — groups & kbd display', () => {
    test('groups variant renders multiple group titles', async ({ page }) => {
        // "Events - select" uses GROUPS_FIXTURE (Navigation / Settings / Actions — 3 groups).
        await openVariant(page, 'Events - select')
        const sandbox = sandboxOf(page)

        await sandbox.getByRole('button', { name: 'Open palette', exact: true }).click()

        const titles = sandbox.locator('.origam-command-palette__group-title')
        await expect.poll(async () => await titles.count(), { timeout: 4000 }).toBeGreaterThanOrEqual(2)
    })

    test('kbd hints render through OrigamKbd', async ({ page }) => {
        // "Default" uses PLAYGROUND_COMMANDS, several of which declare a `kbd` array.
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)

        await sandbox.getByRole('button', { name: 'Open palette', exact: true }).click()

        const kbds = sandbox.locator('.origam-command-palette__item-kbd')
        await expect.poll(async () => await kbds.count(), { timeout: 4000 }).toBeGreaterThan(0)
    })
})

test.describe('OrigamCommandPalette — search / loading icons (#1183)', () => {
    test('SVG passed as prop replaces the mdi glyph (no .mdi-magnify / .mdi-loading rendered)', async ({ page }) => {
        await openVariant(page, 'Prop - icons (SVG)')
        const sandbox = sandboxOf(page)
        await sandbox.getByRole('button', { name: 'Open with SVG icons', exact: true }).click()
        const dialog = sandbox.locator('[role="dialog"]')
        await expect(dialog).toBeVisible({ timeout: 4000 })

        const search = dialog.locator('.origam-command-palette__search-icon')
        await expect(search.locator('svg path')).toHaveAttribute('d', /^M12 2L15 9/)
        const loading = dialog.locator('.origam-command-palette__loading-icon')
        await expect(loading.locator('svg path')).toHaveAttribute('d', /^M12 2A10 10/)
        await expect(dialog.locator('.mdi-magnify')).toHaveCount(0)
        await expect(dialog.locator('.mdi-loading')).toHaveCount(0)
    })

    test('default keeps the mdi glyphs', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)
        await sandbox.getByRole('button', { name: 'Open palette', exact: true }).click()
        const dialog = sandbox.locator('[role="dialog"]')
        await expect(dialog).toBeVisible({ timeout: 4000 })
        await expect(dialog.locator('.mdi-magnify')).toHaveCount(1)
    })

    test('search-icon slot replaces the default icon', async ({ page }) => {
        await openVariant(page, 'Slots - Search icon')
        const sandbox = sandboxOf(page)
        await sandbox.getByRole('button', { name: 'Open with custom search icon', exact: true }).click()
        const dialog = sandbox.locator('[role="dialog"]')
        await expect(dialog).toBeVisible({ timeout: 4000 })
        await expect(dialog.locator('[data-cy="slot-search-icon"]')).toBeVisible()
        await expect(dialog.locator('.origam-command-palette__search-icon')).toHaveCount(0)
        await expect(dialog.locator('.mdi-magnify')).toHaveCount(0)
    })

    test('loading slot replaces the default loader', async ({ page }) => {
        await openVariant(page, 'Slots - Loading')
        const sandbox = sandboxOf(page)
        await sandbox.getByRole('button', { name: 'Open with custom loader', exact: true }).click()
        const dialog = sandbox.locator('[role="dialog"]')
        await expect(dialog).toBeVisible({ timeout: 4000 })
        await expect(dialog.locator('[data-cy="slot-loading"]')).toBeVisible()
        await expect(dialog.locator('.origam-command-palette__loading-icon')).toHaveCount(0)
        await expect(dialog.locator('.mdi-loading')).toHaveCount(0)
    })
})

test.describe('OrigamCommandPalette — Prop: filter (#1184)', () => {
    const openFilterPalette = async (page: Page, builtInFuzzy = false) => {
        await openVariant(page, 'Prop - filter')
        const sandbox = sandboxOf(page)
        if (builtInFuzzy) {
            await sandbox.getByRole('button', { name: 'Toggle built-in fuzzy match', exact: true }).click()
            await expect(sandbox.getByText('filter: true (built-in fuzzy match)')).toBeVisible()
        }
        await sandbox.getByRole('button', { name: 'Open palette', exact: true }).click()
        await expect(sandbox.locator('[role="dialog"]')).toBeVisible({ timeout: 4000 })
        return sandbox
    }

    test('filter=false: externally ranked hits that are not subsequences of the label stay visible, in the given order', async ({ page }) => {
        const sandbox = await openFilterPalette(page)

        await sandbox.locator('input[role="combobox"]').fill('docker')

        const labels = sandbox.locator('.origam-command-palette__item-label')
        await expect(labels).toHaveText(['Install', 'Deployment guide', 'Configuration'])
    })

    test('filter=false: keyboard navigation walks the given order and Enter selects the active hit', async ({ page }) => {
        const sandbox = await openFilterPalette(page)
        const combobox = sandbox.locator('input[role="combobox"]')

        await combobox.fill('docker')
        const options = sandbox.locator('[role="option"]')
        await expect(options).toHaveCount(3)

        await expect(combobox).toHaveAttribute('aria-activedescendant', (await options.nth(0).getAttribute('id'))!)
        await expect(options.nth(0)).toHaveAttribute('aria-selected', 'true')

        await combobox.press('ArrowDown')
        await expect(combobox).toHaveAttribute('aria-activedescendant', (await options.nth(1).getAttribute('id'))!)
        await expect(options.nth(1)).toHaveAttribute('aria-selected', 'true')

        await combobox.press('Enter')
        await expect(sandbox.locator('[role="dialog"]')).toBeHidden({ timeout: 4000 })
    })

    test('filter=true (negative control): the built-in matcher drops the same hits and shows the empty state', async ({ page }) => {
        const sandbox = await openFilterPalette(page, true)

        await sandbox.locator('input[role="combobox"]').fill('docker')

        await expect(sandbox.locator('[role="option"]')).toHaveCount(0)
        await expect(sandbox.locator('.origam-command-palette__empty')).toBeVisible()
    })
})
