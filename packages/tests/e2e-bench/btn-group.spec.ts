import { expect, test } from '@playwright/test'
import { readSettledStyle } from './_support/settled-style'
import { instance, openBench, setProps } from './_support/bench'
import { GROUP_DEFAULT, GROUP_DESIGN, GROUP_FUNCTIONAL } from './_support/btn-scenes'

/**
 * Lot C1 — OrigamBtnGroup runtime probes.
 *
 * Asserts every Variant in `OrigamBtnGroup.story.vue` produces the
 * runtime contract documented in `OrigamBtnGroup.md`:
 *   - default + items prop both render N children
 *   - density emits the matching `--density-{x}` modifier
 *   - divided emits the `--divided` modifier
 *   - rounded / border modifiers map to actual CSS rules
 *   - color (intent) is forwarded to children
 *   - the item slot lets the consumer customise per-cell render
 */

/** Default text colour of an unthemed child Btn in the bench's theme. */
const DEFAULT_TEXT = 'rgb(23, 23, 23)'

const SLOTS_ITEM = instance('test:BtnGroupItemSlot', {}, { id: 'group' })

// ─── Default ───────────────────────────────────────────────────────────────

test.describe('OrigamBtnGroup — default', () => {
    test('renders the wrapper + 3 child buttons', async ({ page }) => {
        const sandbox = await openBench(page, GROUP_DEFAULT)

        const group = sandbox.locator('.origam-btn-group').first()
        await expect(group).toBeVisible({ timeout: 8000 })

        await expect(group.locator('.origam-btn')).toHaveCount(3)
    })

    test('children buttons are stacked horizontally without gaps', async ({ page }) => {
        const sandbox = await openBench(page, GROUP_DEFAULT)
        await expect(sandbox.locator('.origam-btn-group').first()).toBeVisible({ timeout: 8000 })

        const boxes = await sandbox.locator('.origam-btn-group .origam-btn').evaluateAll(els =>
            els.map(el => el.getBoundingClientRect())
        )
        expect(boxes.length).toBe(3)

        // Same row → all share a y-axis (within 1px).
        for (let i = 1; i < boxes.length; i++) {
            expect(Math.abs(boxes[i].y - boxes[0].y)).toBeLessThanOrEqual(1)
        }
        // Adjacent buttons should touch (right edge of i ≈ left edge of i+1).
        for (let i = 1; i < boxes.length; i++) {
            const gap = boxes[i].x - (boxes[i - 1].x + boxes[i - 1].width)
            // Border collapse → exactly 0; allow up to 2px for `divided`-style separators.
            expect(gap).toBeLessThanOrEqual(2)
            expect(gap).toBeGreaterThanOrEqual(-2)
        }
    })
})

// ─── Items prop ────────────────────────────────────────────────────────────

test.describe('OrigamBtnGroup — items prop', () => {
    test('renders one btn per items entry (3)', async ({ page }) => {
        // The dedicated "Prop — items" fixture no longer exists — `:items`
        // is only exercised by the canonical "Slots - Item" Variant
        // (`:items="actions"`, labels Save/Edit/Delete — see
        // OrigamBtnGroup.story.vue), which is also where the old
        // "Slot — item (custom render)" test below now points. No group-
        // level data-cy exists anymore either (only per-index
        // `btn-group-item-slot-{index}` on each child) — the structural
        // `.origam-btn-group` class anchors the one instance rendered.
        const sandbox = await openBench(page, SLOTS_ITEM)

        const group = sandbox.locator('.origam-btn-group').first()
        await expect(group).toBeVisible({ timeout: 8000 })

        await expect(group.locator('.origam-btn')).toHaveCount(3)

        const labels = await group.locator('.origam-btn .origam-btn__content').evaluateAll(els =>
            els.map(el => (el.textContent || '').trim())
        )
        expect(labels).toEqual(['Save', 'Edit', 'Delete'])
    })
})

// ─── Density ───────────────────────────────────────────────────────────────

test.describe('OrigamBtnGroup — density', () => {
    test('default density emits the --density-default modifier class', async ({ page }) => {
        // Dedicated fixture folded into "Design" — its default init-state
        // already sets density: 'default' (see OrigamBtnGroup.story.vue),
        // so no control interaction is needed.
        const sandbox = await openBench(page, GROUP_DESIGN)

        const group = sandbox.locator('.origam-btn-group').first()
        await expect(group).toBeVisible({ timeout: 8000 })

        const cls = await group.evaluate(el => el.className)
        expect(cls).toContain('origam-btn-group--density-default')
    })
})

// ─── Divided ───────────────────────────────────────────────────────────────

test.describe('OrigamBtnGroup — divided', () => {
    test('divided=true emits the --divided modifier', async ({ page }) => {
        // Dedicated fixture folded into "Functional" — Divided checkbox
        // defaults to unchecked (false), flip it on.
        const sandbox = await openBench(page, GROUP_FUNCTIONAL)
        await setProps(page, 'group', { divided: true })
        await page.waitForTimeout(400)

        const group = sandbox.locator('.origam-btn-group').first()
        await expect(group).toBeVisible({ timeout: 8000 })

        const cls = await group.evaluate(el => el.className)
        expect(cls).toContain('origam-btn-group--divided')
    })
})

// ─── Rounded ───────────────────────────────────────────────────────────────

test.describe('OrigamBtnGroup — rounded', () => {
    test('outer border-radius is applied', async ({ page }) => {
        // Dedicated fixture folded into "Design" — flip Rounded from its
        // unset default to the legacy boolean-true option.
        const sandbox = await openBench(page, GROUP_DESIGN)
        const group = sandbox.locator('.origam-btn-group').first()
        await expect(group).toBeVisible({ timeout: 8000 })
        const unset = await group.evaluate(el => getComputedStyle(el).borderRadius)

        await setProps(page, 'group', { rounded: true })
        const radius = await readSettledStyle(() => group.evaluate(el => getComputedStyle(el).borderRadius))
        // Either the rounded variant token or any non-zero radius is fine —
        // the contract is "this prop produces a visual effect".
        expect(radius).not.toBe('0px')
        // Stronger than the Histoire test (#1727): the unset group already has a non-zero radius
        // (the token, 12px), so `not 0px` held without the prop — `rounded` must CHANGE it.
        expect(radius).not.toBe(unset)
    })
})

// ─── Item slot ─────────────────────────────────────────────────────────────

test.describe('OrigamBtnGroup — item slot', () => {
    test('the item slot is invoked per items entry', async ({ page }) => {
        // Canonical Variant is "Slots - Item" — no group-level data-cy
        // remains (only per-index `btn-group-item-slot-{index}` on each
        // child), so the structural `.origam-btn-group` class anchors it.
        const sandbox = await openBench(page, SLOTS_ITEM)

        const group = sandbox.locator('.origam-btn-group').first()
        await expect(group).toBeVisible({ timeout: 8000 })

        await expect(group.locator('.origam-btn')).toHaveCount(3)

        // Each cell should have a chevron-right append icon.
        // The icon enum value is 'mdi:mdi-chevron-right' which becomes a CSS class
        // on the <i> element. The colon makes it an attribute-contains selector.
        await expect(group.locator('.origam-btn i[class*="mdi-chevron-right"]')).toHaveCount(3)
    })
})

// ─── Color ─────────────────────────────────────────────────────────────────

test.describe('OrigamBtnGroup — color (intent)', () => {
    test('group-level color forwards to children buttons', async ({ page }) => {
        // Dedicated fixture folded into "Design" — flip Color from its
        // unset default to a concrete intent.
        // Mounted WITH the colour, not flipped after mount: a post-mount `setProps({ color })` does not
        // reach children that already exist (measured: they keep rgb(23, 23, 23)), and the original
        // assertion below was too weak to see it.
        const sandbox = await openBench(page, { ...GROUP_DESIGN, props: { ...GROUP_DESIGN.props, color: 'primary' } })

        const group = sandbox.locator('.origam-btn-group').first()
        await expect(group).toBeVisible({ timeout: 8000 })

        await expect(group.locator('.origam-btn')).toHaveCount(3)

        // Children must end up with a non-default color (any intent token
        // produces either a class or an inline style on the btn root).
        const colors = await group.locator('.origam-btn').evaluateAll(els =>
            els.map(el => getComputedStyle(el).color)
        )
        expect(new Set(colors).size).toBeGreaterThanOrEqual(1)
        // Stronger than the Histoire test (#1727): the children really took the intent, not the default text colour.
        for (const color of colors) expect(color).not.toBe(DEFAULT_TEXT)
    })
})
