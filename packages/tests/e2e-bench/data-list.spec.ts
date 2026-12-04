import { expect, test, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * OrigamDataList — avatar mode (back-compat) and KV mode (PDF design).
 *
 * Migrated from `e2e/data-list.spec.ts` (#1727, L7b): one scene per Variant, the
 * `Density` / `Border` / `Rounded` / `Mode` / icon HstSelects become `setProps` on
 * the mounted instance, and the scoped slots (`#item`, `#item.title`, `#value`)
 * and the `{ component }` KV cells live in the `test:DataListSlots` /
 * `test:DataListKvMixed` fixtures.
 */
const BASIC_ITEMS = [
    { title: { text: 'Status' }, text: [{ text: 'Active' }] },
    { title: { text: 'Created' }, text: [{ text: '2024-01-15' }] },
    { title: { text: 'Owner' }, text: [{ text: 'Alice Dupont' }] },
    { title: { text: 'Priority' }, text: [{ text: 'High' }] }
]

const KV_ITEMS = [
    { key: 'Status', value: 'Active' },
    { key: 'Owner', value: 'Arnaud Martin' },
    { key: 'Created at', value: 'Apr 12, 2026' },
    { key: 'Priority', value: 'High' }
]

const design = () => instance('OrigamDataList', { items: BASIC_ITEMS, border: false }, { id: 'list' })

const functional = () => instance('OrigamDataList', { items: BASIC_ITEMS, mode: 'avatar' }, { id: 'list' })

/** The `Mode` HstSelect of `Functional`: the story swaps the items with the mode. */
const openKv = async (page: Page) => {
    await openBench(page, functional())
    await setProps(page, 'list', { mode: 'kv', items: KV_ITEMS })
}

test.describe('OrigamDataList — avatar mode (back-compat)', () => {
    test('Basic variant — renders a definition list', async ({ page }) => {
        await openBench(page, design())
        await expect(page.locator('.origam-data-list').first()).toBeVisible()
        // Default mode is `avatar`, so the modifier class must be present.
        await expect(page.locator('.origam-data-list--mode-avatar').first()).toBeVisible()
    })

    test('Basic variant — title and text content are visible', async ({ page }) => {
        await openBench(page, design())
        await expect(page.getByText('Status')).toBeVisible()
        await expect(page.getByText('Active')).toBeVisible()
    })

    test('Density variant — renders with density class', async ({ page }) => {
        await openBench(page, design())
        await setProps(page, 'list', { density: 'compact' })
        await expect(page.locator('.origam-data-list--density-compact').first()).toBeVisible()
    })

    test('Adjacent icons variant — renders with icon controls', async ({ page }) => {
        await openBench(page, functional())
        await setProps(page, 'list', { prependIcon: 'mdi:mdi-account', appendIcon: 'mdi:mdi-star' })
        await expect(page.locator('.origam-icon.mdi-account').first()).toBeVisible()
        await expect(page.locator('.origam-icon.mdi-star').first()).toBeVisible()
    })

    test('Border and rounded variant — renders', async ({ page }) => {
        await openBench(page, design())
        await setProps(page, 'list', { border: true, rounded: 'small' })
        const root = page.locator('.origam-data-list').first()
        await expect(root).toHaveClass(/origam-data-list--border/)
        await expect(root).toHaveClass(/origam-data-list--rounded-small/)
    })

    test('Slot — item renders custom item content', async ({ page }) => {
        await openBench(page, instance('test:DataListSlots', { variant: 'item' }, { id: 'list' }))
        await expect(page.locator('.origam-data-list').first()).toBeVisible()
        await expect(page.getByText('Status')).toBeVisible()
        // the slot's own markup (a <strong> title next to a <span> text), not the default renderer
        await expect(page.locator('.origam-data-list strong').first()).toHaveText('Status')
    })

    test('Slot — item.title renders custom title', async ({ page }) => {
        await openBench(page, instance('test:DataListSlots', { variant: 'item-title' }, { id: 'list' }))
        await expect(page.locator('.origam-data-list').first()).toBeVisible()
        await expect(page.locator('.origam-data-list em').first()).toBeVisible()
    })

    test('Playground — data list renders with all controls', async ({ page }) => {
        await openBench(page, instance('OrigamDataList', { items: BASIC_ITEMS, mode: 'avatar', border: false }, { id: 'list' }))
        await expect(page.locator('.origam-data-list').first()).toBeVisible()
    })
})

// ───────────────────────────────────────────────────────────────────
// KV mode — PDF-aligned key/value rows
// ───────────────────────────────────────────────────────────────────

test.describe('OrigamDataList — KV mode (PDF design)', () => {
    test('KV basic — root carries the kv mode class', async ({ page }) => {
        await openKv(page)
        const root = page.locator('.origam-data-list--mode-kv').first()
        await expect(root).toBeVisible()
        // Sanity: the same element is also a `<dl>` (semantic).
        expect(await root.evaluate(el => el.tagName.toLowerCase())).toBe('dl')
    })

    test('KV basic — emits one <dt>+<dd> per item (4 rows)', async ({ page }) => {
        await openKv(page)
        const root = page.locator('.origam-data-list--mode-kv').first()
        await expect(root).toBeVisible()

        const counts = await root.evaluate(el => ({
            rows: el.querySelectorAll('.origam-data-list__kv-row').length,
            dts: el.querySelectorAll('dt.origam-data-list__kv-key').length,
            dds: el.querySelectorAll('dd.origam-data-list__kv-value').length
        }))
        expect(counts.rows).toBe(4)
        expect(counts.dts).toBe(4)
        expect(counts.dds).toBe(4)
    })

    test('KV basic — rows expose data-cy keyed off the kebab-cased label', async ({ page }) => {
        await openKv(page)
        // data-cy is generated as `data-list-kv-row-${toKebabCase(item.key)}` by the
        // component. Spaces in `Created at` collapse to a single dash.
        for (const key of ['status', 'owner', 'created-at', 'priority']) {
            await expect(page.locator(`[data-cy="data-list-kv-row-${key}"]`)).toBeVisible()
        }
    })

    test('KV basic — key uses muted color, value uses primary text color', async ({ page }) => {
        await openKv(page)
        const row = page.locator('[data-cy="data-list-kv-row-owner"]').first()
        await expect(row).toBeVisible()

        const colors = await row.evaluate(el => ({
            key: getComputedStyle(el.querySelector('dt')!).color,
            value: getComputedStyle(el.querySelector('dd')!).color
        }))
        // The two columns MUST visually differ. We assert the difference rather than
        // the exact rgb(…) string so a future tweak of the muted ramp doesn't tear
        // the test. If key === value, the token wiring (`--origam-data-list__kv---
        // key-color` / `value-color`) is missing.
        expect(colors.key).not.toBe(colors.value)
        // Sanity: both must be valid `rgb(…)` strings — never empty or `inherit`.
        expect(colors.key).toMatch(/^rgb/)
        expect(colors.value).toMatch(/^rgb/)
    })

    test('KV basic — renders text values verbatim', async ({ page }) => {
        await openKv(page)
        await expect(page.getByText('Arnaud Martin').first()).toBeVisible()
        await expect(page.getByText('Apr 12, 2026').first()).toBeVisible()
    })

    test('KV mixed — chip-valued row renders an .origam-chip inside <dd>', async ({ page }) => {
        await openBench(page, instance('test:DataListKvMixed', {}, { id: 'list' }))
        await expect(page.locator('.origam-data-list--mode-kv').first()).toBeVisible()

        // Status row should host a chip in its <dd>.
        const statusRow = page.locator('[data-cy="data-list-kv-row-status"]').first()
        await expect(statusRow).toBeVisible()
        await expect(statusRow.locator('dd .origam-chip')).not.toHaveCount(0)

        // Priority row should also host a chip (different intent).
        await expect(page.locator('[data-cy="data-list-kv-row-priority"]').first().locator('dd .origam-chip')).not.toHaveCount(0)
    })

    test('KV mixed — text-valued row keeps a plain <dd> (no chip)', async ({ page }) => {
        await openBench(page, instance('test:DataListKvMixed', {}, { id: 'list' }))
        const ownerRow = page.locator('[data-cy="data-list-kv-row-owner"]').first()
        await expect(ownerRow).toBeVisible()
        await expect(ownerRow.locator('dd')).toContainText('Arnaud Martin')
        await expect(ownerRow.locator('dd .origam-chip')).toHaveCount(0)
    })

    test('KV slot override — #value slot replaces the default cell renderer', async ({ page }) => {
        await openBench(page, instance('test:DataListSlots', { variant: 'value' }, { id: 'list' }))
        await expect(page.locator('.origam-data-list--mode-kv').first()).toBeVisible()

        // The Owner row uses a `<a href="#owner-profile">` injected by the consumer's slot override.
        const link = page.locator('a[href="#owner-profile"]').first()
        await expect(link).toBeVisible()
        expect(await link.getAttribute('href')).toBe('#owner-profile')
        // The link must live INSIDE the Owner row's <dd>.
        const ownerRow = page.locator('[data-cy="data-list-kv-row-owner"]').first()
        await expect(ownerRow.locator('dd a[href="#owner-profile"]')).toHaveCount(1)
    })

    test('KV mode toggle — selecting Mode=kv on Functional swaps to KV rendering', async ({ page }) => {
        await openBench(page, functional())
        await expect(page.locator('.origam-data-list--mode-avatar').first()).toBeVisible()
        await setProps(page, 'list', { mode: 'kv', items: KV_ITEMS })

        await expect(page.locator('.origam-data-list--mode-kv').first()).toBeVisible()
        await expect(page.locator('.origam-data-list--mode-avatar')).toHaveCount(0)
    })

    /**
     * Classeur claim (C6, gravité majeur, 09-01): "l'id du consommateur n'atteint
     * jamais le <dl> racine — même omission que ConfirmWrapper". Measured stale:
     * `useStyle(dataListStyles, () => props.id)` already seeds the id correctly and
     * the template already binds `:id="id"` on the root `<dl>` (fixed by 4022932d).
     * This test locks the already-correct behaviour in place.
     */
    test('Root <dl> carries an id (déjà corrigé — 4022932d)', async ({ page }) => {
        await openBench(page, design())
        const dl = page.locator('dl.origam-data-list').first()
        await expect(dl).toBeVisible()

        expect(await dl.evaluate((el) => el.tagName.toLowerCase())).toBe('dl')
        expect(await dl.getAttribute('id')).toBeTruthy()
    })
})
