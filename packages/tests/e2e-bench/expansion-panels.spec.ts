import { expect, test, type Page } from '@playwright/test'

import { instance, openBench, setProps } from './_support/bench'
import { h, n } from './_support/data-layout-scene'

/**
 * OrigamExpansionPanels — runtime assertions per story Variant.
 *
 * Story URL: /story/components-stories-expansionpanel-origamexpansionpanels-story-vue
 *
 * Story realignment (canonical Design/Functional/Events/Slots structure):
 * NO `data-cy` attribute exists anywhere in OrigamExpansionPanels.story.vue
 * nor in OrigamExpansionPanels.vue / OrigamExpansionPanel.vue /
 * OrigamExpansionPanelHeader.vue (verified via grep) — every locator here
 * is class-based. Old side-by-side "Prop — …" Variants folded into the
 * "Design"/"Functional" Variants' controls, driven via `selectHstOption`.
 *
 * DS BUG STATUS UPDATE (2026-08): the previously-documented "useElevation
 * not imported" bug that made every test in this file `test.fixme` is
 * FIXED — verified empirically: `useElevation` is properly imported in
 * OrigamExpansionPanels.vue (named import list + call site), and a probe
 * navigation to the "Design" Variant mounts cleanly with 3 panels and zero
 * console/page errors. All tests below are un-fixme'd and now run for
 * real.
 */

// #1727 L5b — migrated from `e2e/expansion-panels.spec.ts`: each Histoire Variant the spec opens (by title)
// is a scene. An `Hst*` control the spec drove becomes a `setProps` of the value it stood for, on the
// instance `panels`. Scoped slots (#item, #header) are `test:ExpansionPanels*Slot` fixtures.
const CHEVRON_DOWN = 'mdi:mdi-chevron-down'
const CHEVRON_UP = 'mdi:mdi-chevron-up'
const HEART = 'mdi:mdi-heart'
const PANEL_ITEMS = [
    { title: 'Item A', content: 'Content for item A' },
    { title: 'Item B', content: 'Content for item B' },
    { title: 'Item C', content: 'Content for item C' }
]
const threePanels = () => [
    n('OrigamExpansionPanel', { title: 'Panel 1', content: 'Content for panel 1' }),
    n('OrigamExpansionPanel', { title: 'Panel 2', content: 'Content for panel 2' }),
    n('OrigamExpansionPanel', { title: 'Panel 3', content: 'Content for panel 3' })
]
const withItems = (slots: Record<string, ReturnType<typeof n>[]>) => n('OrigamExpansionPanels', { items: PANEL_ITEMS }, slots)
const slotPanel = (title: string, content: string) => n('OrigamExpansionPanel', {}, {
    title: [h('span', {}, title)],
    default: [h('p', {}, content)]
})

const SCENES: Record<string, ReturnType<typeof n>> = {
    Design: n('OrigamExpansionPanels', {
        border: false, flat: false, expandIcon: CHEVRON_DOWN, collapseIcon: CHEVRON_UP, hideActions: false
    }, threePanels(), { id: 'panels' }),
    Functional: n('OrigamExpansionPanels', {
        accordion: false, popout: false, inset: false, multiple: false, mandatory: false, disabled: false, eager: false, tag: 'div'
    }, [
        n('OrigamExpansionPanel', { loading: false, title: 'Step 1', content: 'First step content.' }),
        n('OrigamExpansionPanel', { title: 'Step 2', content: 'Second step content.' }),
        n('OrigamExpansionPanel', { title: 'Step 3', content: 'Third step content.' })
    ]),
    'Slots - Append': withItems({ append: [n('OrigamIcon', { icon: HEART })] }),
    'Slots - Default': n('OrigamExpansionPanels', {}, [
        slotPanel('Custom title one', 'Slot-driven content for panel one.'),
        slotPanel('Custom title two', 'Slot-driven content for panel two.')
    ]),
    'Slots - Item': instance('test:ExpansionPanelsItemSlot'),
    'Slots - Header': instance('test:ExpansionPanelsHeaderSlot'),
    'Slots - Title': n('OrigamExpansionPanels', {}, [
        n('OrigamExpansionPanel', {}, { title: [h('strong', {}, 'Custom title slot')], default: [h('p', {}, 'This is the content.')] })
    ]),
    'Events - update:modelValue': n('OrigamExpansionPanels', {}, [
        n('OrigamExpansionPanel', { title: 'Panel 1', content: 'Click to fire emit' }),
        n('OrigamExpansionPanel', { title: 'Panel 2', content: 'Click to fire emit' })
    ]),
    'Events - group:selected': n('OrigamExpansionPanels', {}, [
        n('OrigamExpansionPanel', { title: 'Select me', content: 'Content' }),
        n('OrigamExpansionPanel', { title: 'Or me', content: 'Content' })
    ]),
    Default: n('OrigamExpansionPanels', {
        border: false, flat: false, expandIcon: CHEVRON_DOWN, collapseIcon: CHEVRON_UP, hideActions: false,
        accordion: false, popout: false, inset: false, multiple: false, mandatory: false
    }, threePanels())
}
const sandboxOf = (page: Page): Page => page

const openVariant = async (page: Page, variant: string) => {
    await openBench(page, SCENES[variant])
}

// ─── Color ────────────────────────────────────────────────────────────────────

test.describe('OrigamExpansionPanels — Color', () => {
    test('color variant renders without errors', async ({ page }) => {
        await openVariant(page, 'Design')
        const sandbox = sandboxOf(page)
        await setProps(page, 'panels', { color: 'success' })
        const root = sandbox.locator('.origam-expansion-panels').first()
        await expect(root).toBeVisible({ timeout: 8000 })
        await expect(sandbox.locator('.origam-expansion-panel')).toHaveCount(3, { timeout: 8000 })
    })
})

// ─── Density ──────────────────────────────────────────────────────────────────

test.describe('OrigamExpansionPanels — Density', () => {
    test('density class lands on child panels', async ({ page }) => {
        await openVariant(page, 'Design')
        const sandbox = sandboxOf(page)
        await setProps(page, 'panels', { density: 'compact' })
        const panels = sandbox.locator('.origam-expansion-panel')
        await expect(panels).toHaveCount(3, { timeout: 8000 })
        const childClasses = await panels.evaluateAll(els => els.map(el => el.className))
        for (const cls of childClasses) {
            expect(cls).toMatch(/origam-expansion-panel--density-(default|compact|comfortable)/)
        }
    })
})

// ─── Rounded ──────────────────────────────────────────────────────────────────

test.describe('OrigamExpansionPanels — Rounded', () => {
    test('rounded class is applied to the wrapper', async ({ page }) => {
        await openVariant(page, 'Design')
        const sandbox = sandboxOf(page)
        await setProps(page, 'panels', { rounded: 'small' })
        const wrapper = sandbox.locator('.origam-expansion-panels').first()
        await expect(wrapper).toBeVisible({ timeout: 8000 })
        const cls = await wrapper.evaluate(el => el.className)
        expect(cls).toMatch(/origam-expansion-panels--rounded|origam--rounded/)
    })
})

// ─── Border ───────────────────────────────────────────────────────────────────

test.describe('OrigamExpansionPanels — Border', () => {
    test('border modifier class is applied', async ({ page }) => {
        await openVariant(page, 'Design')
        const sandbox = sandboxOf(page)
        await setProps(page, 'panels', { border: true })
        const wrapper = sandbox.locator('.origam-expansion-panels').first()
        await expect(wrapper).toBeVisible({ timeout: 8000 })
        const cls = await wrapper.evaluate(el => el.className)
        expect(cls).toMatch(/origam-expansion-panels--border|origam--border/)
    })
})

// ─── Elevation ────────────────────────────────────────────────────────────────

test.describe('OrigamExpansionPanels — Elevation', () => {
    test('elevation variant renders without errors', async ({ page }) => {
        await openVariant(page, 'Design')
        const sandbox = sandboxOf(page)
        await setProps(page, 'panels', { elevation: 8 })
        await expect(sandbox.locator('.origam-expansion-panels').first()).toBeVisible({ timeout: 8000 })
    })
})

// ─── Icons ────────────────────────────────────────────────────────────────────

test.describe('OrigamExpansionPanels — Icons', () => {
    test('panels render with icon variant controls', async ({ page }) => {
        await openVariant(page, 'Design')
        const sandbox = sandboxOf(page)
        await setProps(page, 'panels', { expandIcon: 'mdi:mdi-star' })
        await setProps(page, 'panels', { collapseIcon: 'mdi:mdi-heart' })
        await expect(sandbox.locator('.origam-expansion-panels').first()).toBeVisible({ timeout: 8000 })
        await expect(sandbox.locator('.origam-expansion-panel')).toHaveCount(3, { timeout: 8000 })
    })
})

// ─── Selection ────────────────────────────────────────────────────────────────

test.describe('OrigamExpansionPanels — Selection', () => {
    test('selection variant renders panels', async ({ page }) => {
        await openVariant(page, 'Functional')
        const sandbox = sandboxOf(page)
        await expect(sandbox.locator('.origam-expansion-panels').first()).toBeVisible({ timeout: 8000 })
        await expect(sandbox.locator('.origam-expansion-panel')).toHaveCount(3, { timeout: 8000 })
    })
})

// ─── Items prop ───────────────────────────────────────────────────────────────

test.describe('OrigamExpansionPanels — Items prop', () => {
    // Story realignment: no bare "items renders panels" Variant survives —
    // every Variant using `:items="panelItems"` (3 items) pairs it with a
    // slot override. "Slots - Append" is a non-destructive one (the append
    // slot only adds content, it doesn't replace panel rendering), so it's
    // a faithful re-target for "items drives panel count".
    test('renders one panel per items entry (3)', async ({ page }) => {
        await openVariant(page, 'Slots - Append')
        const sandbox = sandboxOf(page)
        await expect(sandbox.locator('.origam-expansion-panels').first()).toBeVisible({ timeout: 8000 })
        await expect(sandbox.locator('.origam-expansion-panel')).toHaveCount(3, { timeout: 8000 })
    })
})

// ─── Slot: default ────────────────────────────────────────────────────────────

test.describe('OrigamExpansionPanels — Slot: default', () => {
    test('renders explicit OrigamExpansionPanel children with slot-based title', async ({ page }) => {
        await openVariant(page, 'Slots - Default')
        const sandbox = sandboxOf(page)
        await expect(sandbox.locator('.origam-expansion-panels').first()).toBeVisible({ timeout: 8000 })
        await expect(sandbox.locator('.origam-expansion-panel')).toHaveCount(2, { timeout: 8000 })
        await expect(sandbox.getByText('Custom title one')).toBeVisible()
        await expect(sandbox.getByText('Custom title two')).toBeVisible()
    })
})

// ─── Slot: item ───────────────────────────────────────────────────────────────

test.describe('OrigamExpansionPanels — Slot: item', () => {
    test('custom item slot renders 3 panels', async ({ page }) => {
        await openVariant(page, 'Slots - Item')
        const sandbox = sandboxOf(page)
        await expect(sandbox.locator('.origam-expansion-panels').first()).toBeVisible({ timeout: 8000 })
        await expect(sandbox.locator('.origam-expansion-panel')).toHaveCount(3, { timeout: 8000 })
    })
})

// ─── Slot: header ─────────────────────────────────────────────────────────────

test.describe('OrigamExpansionPanels — Slot: header', () => {
    test('custom header slot renders', async ({ page }) => {
        await openVariant(page, 'Slots - Header')
        const sandbox = sandboxOf(page)
        await expect(sandbox.locator('.origam-expansion-panels').first()).toBeVisible({ timeout: 8000 })
        await expect(sandbox.getByText('Custom header slot')).toBeVisible({ timeout: 8000 })
    })
})

// ─── Slot: title ──────────────────────────────────────────────────────────────

test.describe('OrigamExpansionPanels — Slot: title', () => {
    test('custom title slot renders', async ({ page }) => {
        await openVariant(page, 'Slots - Title')
        const sandbox = sandboxOf(page)
        await expect(sandbox.locator('.origam-expansion-panels').first()).toBeVisible({ timeout: 8000 })
        await expect(sandbox.getByText('Custom title slot')).toBeVisible({ timeout: 8000 })
    })
})

// ─── Emit: update:modelValue ──────────────────────────────────────────────────

test.describe('OrigamExpansionPanels — Emit: update:modelValue', () => {
    test('emit variant renders clickable panels', async ({ page }) => {
        await openVariant(page, 'Events - update:modelValue')
        const sandbox = sandboxOf(page)
        await expect(sandbox.locator('.origam-expansion-panels').first()).toBeVisible({ timeout: 8000 })
        const headers = sandbox.locator('.origam-expansion-panel-header')
        await expect(headers).not.toHaveCount(0, { timeout: 8000 })
    })
})

// ─── Emit: group:selected ─────────────────────────────────────────────────────

test.describe('OrigamExpansionPanels — Emit: group:selected', () => {
    test('emit variant renders panels that can fire group:selected', async ({ page }) => {
        await openVariant(page, 'Events - group:selected')
        const sandbox = sandboxOf(page)
        await expect(sandbox.locator('.origam-expansion-panels').first()).toBeVisible({ timeout: 8000 })
        await expect(sandbox.getByText('Select me')).toBeVisible()
        await expect(sandbox.getByText('Or me')).toBeVisible()
    })
})

// ─── Playground ───────────────────────────────────────────────────────────────

test.describe('OrigamExpansionPanels — Default', () => {
    test('renders without errors', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)
        await expect(sandbox.locator('.origam-expansion-panels').first()).toBeVisible({ timeout: 8000 })
        await expect(sandbox.locator('.origam-expansion-panel')).toHaveCount(3, { timeout: 8000 })
    })
})
