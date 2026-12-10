import { expect, test, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'
import { n } from './_support/data-layout-scene'

/**
 * Lot C2 — OrigamChipGroup runtime probes.
 *
 * Asserts every Variant in `OrigamChipGroup.story.vue` produces the
 * runtime contract documented in `OrigamChipGroup.md`:
 *   - default renders group + 3 chips; clicking a chip selects it
 *   - multiple: clicking several chips selects each one
 *   - mandatory: deselecting the only active chip has no effect
 *   - filter: selected chip shows the filter icon
 *   - wrap: chips flow onto new lines, no scroll, no arrows
 *   - color: forwarded to child chips
 *
 * Story realignment (canonical Design/Functional/Events/Slots structure):
 * neither OrigamChip.vue nor OrigamChipGroup.vue carry ANY `data-cy` hooks
 * (verified via grep) — the old story's `[data-cy="chip-group-…"]`
 * selectors were entirely story-side fall-through that no longer exists.
 * All locators here are class-based (`.origam-chip-group`, `.origam-chip`)
 * or text-based (chip label). The old side-by-side "Prop — multiple /
 * mandatory / filter / color" fixture Variants are gone —
 * multiple/mandatory/filter are now HstCheckbox controls on the
 * "Functional"/"Design" Variants, driven via `toggleHstCheckbox`; color is
 * the "Design" Variant's Color HstSelect, forwarded to child chips via
 * `origam-defaults-provider` (verified in OrigamChipGroup.vue).
 */

/*
 * #1727 L5 — migrated from `e2e/chip-group.spec.ts`. Each Histoire Variant is a scene; a click on an
 * `HstCheckbox` / `HstSelect` becomes a `setProps` of the value it stands for (no remount). The
 * story-local `v-model` + `.story-status` of `Functional` / `Default` live in the `test:ChipGroupModel`
 * fixture, which forwards the scene's props to the group.
 */
const chips = () => [
    n('OrigamChip', { value: 1, link: true, text: 'Alpha' }),
    n('OrigamChip', { value: 2, link: true, text: 'Beta' }),
    n('OrigamChip', { value: 3, link: true, text: 'Gamma' })
]

const SCENES: Record<string, ReturnType<typeof n>> = {
    Design: n('OrigamChipGroup', { color: 'primary', direction: 'horizontal' }, chips(), { id: 'group' }),
    Default: instance('test:ChipGroupModel', { color: 'primary', multiple: false, mandatory: false, filter: false, direction: 'horizontal' }, { id: 'group' }),
    Functional: instance('test:ChipGroupModel', { multiple: false, mandatory: false, filter: false, disabled: false }, { id: 'group' })
}

const sandboxOf = (page: Page): Page => page

const openVariant = async (page: Page, variant: string) => {
    await openBench(page, SCENES[variant])
}

// ─── Default ────────────────────────────────────────────────────────────────

test.describe('OrigamChipGroup — default', () => {
    test('renders the group wrapper with 3 child chips', async ({ page }) => {
        await openVariant(page, 'Design')
        const sandbox = sandboxOf(page)

        const group = sandbox.locator('.origam-chip-group').first()
        await expect(group).toBeVisible({ timeout: 8000 })
        await expect(group.locator('.origam-chip')).toHaveCount(3, { timeout: 8000 })
    })

    test('clicking a chip toggles selection and updates status', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)

        const chip1 = sandbox.locator('.origam-chip', { hasText: 'Alpha' }).first()
        await expect(chip1).toBeVisible({ timeout: 8000 })
        await chip1.click()
        await page.waitForTimeout(300)

        // Status display should show the selected value (1)
        const status = sandbox.locator('.story-status').first()
        await expect(status).toContainText('1')
    })
})

// ─── Multiple ───────────────────────────────────────────────────────────────

test.describe('OrigamChipGroup — multiple', () => {
    test('multiple chips can be selected simultaneously', async ({ page }) => {
        await openVariant(page, 'Functional')
        const sandbox = sandboxOf(page)
        await setProps(page, 'group', { multiple: true })

        const chipA = sandbox.locator('.origam-chip', { hasText: 'Alpha' }).first()
        const chipB = sandbox.locator('.origam-chip', { hasText: 'Beta' }).first()
        await expect(chipA).toBeVisible({ timeout: 8000 })

        await chipA.click()
        await page.waitForTimeout(200)
        await chipB.click()
        await page.waitForTimeout(200)

        const status = sandbox.locator('.story-status').first()
        const text = await status.innerText()
        // Both values (1 and 2) should be in the status
        expect(text).toContain('1')
        expect(text).toContain('2')
    })
})

// ─── Mandatory ──────────────────────────────────────────────────────────────

test.describe('OrigamChipGroup — mandatory', () => {
    test('mandatory mode keeps at least one chip selected', async ({ page }) => {
        await openVariant(page, 'Functional')
        const sandbox = sandboxOf(page)
        await setProps(page, 'group', { mandatory: true })

        const statusEl = sandbox.locator('.story-status').first()
        await expect(statusEl).toBeVisible({ timeout: 8000 })

        const chipAlpha = sandbox.locator('.origam-chip', { hasText: 'Alpha' }).first()
        // Select it first (functionalModel starts undefined).
        await chipAlpha.click()
        await page.waitForTimeout(300)
        await expect(statusEl).toContainText('1')

        // Click the already-selected chip again → mandatory prevents deselection.
        await chipAlpha.click()
        await page.waitForTimeout(300)

        const text = await statusEl.innerText()
        expect(text).toContain('1')
    })
})

// ─── Filter ─────────────────────────────────────────────────────────────────

test.describe('OrigamChipGroup — filter', () => {
    test('filter group renders chips and selecting one shows filter icon', async ({ page }) => {
        // #400/L55 — la prop `filter` d'OrigamChipGroup etait declaree sur
        // IChipGroupProps et lue NULLE PART. Elle cascade desormais vers les
        // chips enfants via slotDefaults, comme color / bgColor / active /
        // hover. Le test.fail() qui documentait le bug est retire : il passe.
        await openVariant(page, 'Functional')
        const sandbox = sandboxOf(page)
        await setProps(page, 'group', { filter: true })

        const group = sandbox.locator('.origam-chip-group').first()
        await expect(group).toBeVisible({ timeout: 8000 })

        const chip1 = sandbox.locator('.origam-chip', { hasText: 'Alpha' }).first()
        await chip1.click()
        await page.waitForTimeout(300)

        // The chip__filter div should now be visible
        const filterEl = chip1.locator('.origam-chip__filter').first()
        await expect(filterEl).toBeVisible()
    })
})

// ─── Wrap ───────────────────────────────────────────────────────────────────

test.describe('OrigamChipGroup — wrap', () => {
    // Narrow host: the 3 chips cannot fit on one line.
    const NARROW = n('OrigamChipGroup', { color: 'primary', style: 'width: 150px', showArrows: 'always' }, chips(), { id: 'group' })

    const measure = (page: Page) => page.evaluate(() => {
        const q = (s: string) => document.querySelector(s) as HTMLElement
        const tops = [...document.querySelectorAll('.origam-chip-group .origam-chip')]
            .map(c => Math.round(c.getBoundingClientRect().top))
        const container = q('.origam-chip-group .origam-slide-group__container')
        return {
            rows: new Set(tops).size,
            scrollable: container.scrollWidth > container.clientWidth + 1,
            arrows: document.querySelectorAll('.origam-chip-group .origam-slide-group__prev, .origam-chip-group .origam-slide-group__next').length
        }
    })

    test('wrap=false keeps a single scrolling line', async ({ page }) => {
        await openBench(page, NARROW)
        await expect(page.locator('.origam-chip-group .origam-chip').first()).toBeVisible({ timeout: 8000 })
        const m = await measure(page)
        expect(m.rows).toBe(1)
        expect(m.scrollable).toBe(true)
    })

    test('wrap=true wraps chips onto several rows, no scroll, no arrows', async ({ page }) => {
        await openBench(page, NARROW)
        await expect(page.locator('.origam-chip-group .origam-chip').first()).toBeVisible({ timeout: 8000 })
        await setProps(page, 'group', { wrap: true })
        await expect.poll(async () => {
            const m = await measure(page)
            return m.rows > 1 && !m.scrollable && m.arrows === 0
        }).toBe(true)
    })
})

// ─── Color ──────────────────────────────────────────────────────────────────

test.describe('OrigamChipGroup — color', () => {
    test('color prop is forwarded to child chips via origam-defaults-provider', async ({ page }) => {
        await openVariant(page, 'Design')
        const sandbox = sandboxOf(page)

        const group = sandbox.locator('.origam-chip-group').first()
        await expect(group).toBeVisible({ timeout: 8000 })
        // Design Variant init-state already sets color: 'primary' — no control change needed.
        const chips = group.locator('.origam-chip')
        await expect(chips).toHaveCount(3)
        const firstChipClass = await chips.first().evaluate((el) => el.className)
        expect(firstChipClass).toContain('origam--color-primary')

        await setProps(page, 'group', { color: 'success' })
        await expect(chips.first()).toHaveClass(/origam--color-success/, { timeout: 4000 })
    })
})
