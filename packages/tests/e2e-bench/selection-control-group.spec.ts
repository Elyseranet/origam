import { expect, test } from '@playwright/test'
import { MDI_ICONS } from '../../ds/src/enums/Commons/mdi.enum'
import { benchEvents, instance, openBench, setProps } from './_support/bench'

/**
 * OrigamSelectionControlGroup — runtime assertions per story Variant.
 *
 * Migrated from Histoire to the playground bench (#1727). A Variant is a scene; what an
 * `Hst*` control did (type / density / inline / disabled…) is `setProps` on the MOUNTED
 * instance (no remount, same reactivity path as the Histoire control).
 *
 * History kept from the Histoire version: the native `<input>` once never received `type` /
 * `disabled` from the GROUP's defaults injection (the documented usage), so a click never
 * toggled it. Fixed centrally in the theme-props-resolver (e66dac68); the `type` and
 * `aria-disabled` tests below are the non-regression for it — do NOT disable them without
 * re-measuring.
 */

const OPTIONS = (labels: string[], values = ['a', 'b', 'c']) =>
    labels.map((label, i) => instance('OrigamSelectionControl', { value: values[i], label }, { id: `opt-${values[i]}` }))
const GROUP = (props: Record<string, unknown>, labels: string[], values?: string[]) =>
    instance('OrigamSelectionControlGroup', props, { id: 'group', children: { default: OPTIONS(labels, values) } })

const ABC = ['Option A', 'Option B', 'Option C']
const CHECK_ICONS = { trueIcon: MDI_ICONS.CHECKBOX_MARKED_OUTLINE, falseIcon: MDI_ICONS.CHECKBOX_BLANK_OUTLINE }
const RADIO_ICONS = { trueIcon: MDI_ICONS.RADIOBOX_MARKED, falseIcon: MDI_ICONS.RADIOBOX_BLANK }

const SCENES = {
    design: GROUP({ type: 'checkbox', color: 'primary', density: 'default', inline: false, ripple: true, ...CHECK_ICONS }, ABC),
    functional: GROUP({ type: 'checkbox', multiple: true, disabled: false, readonly: false, error: false, ...CHECK_ICONS }, ABC),
    emit: GROUP({ type: 'checkbox', multiple: true, ...CHECK_ICONS }, ABC),
    slotDefault: GROUP({ type: 'radio', ...RADIO_ICONS }, ['Choice X', 'Choice Y', 'Choice Z'], ['x', 'y', 'z']),
    slotItem: instance('test:SelectionControlGroupItemSlot'),
    playground: GROUP({ color: 'primary', density: 'default', type: 'checkbox', multiple: true, inline: false, disabled: false, readonly: false, error: false, ripple: true, ...CHECK_ICONS }, ['Alpha', 'Beta', 'Gamma'])
}

const group = (page: import('@playwright/test').Page) => page.locator('.origam-selection-control-group').first()

// ─── Type ─────────────────────────────────────────────────────────────────────

test.describe('OrigamSelectionControlGroup — Type', () => {
    test('renders controls in the type Variant regardless of type', async ({ page }) => {
        await openBench(page, SCENES.functional)
        await expect(group(page)).toBeVisible({ timeout: 8000 })
        await expect(group(page).locator('.origam-selection-control')).toHaveCount(3)
    })

    test('switching type to radio still renders 3 controls', async ({ page }) => {
        await openBench(page, SCENES.functional)
        await setProps(page, 'group', { type: 'radio' })
        await expect(group(page).locator('.origam-selection-control')).toHaveCount(3)
        // stronger than the Histoire count-only check: the type really reaches the native inputs
        for (const input of await group(page).locator('.origam-selection-control__input input').all()) {
            await expect(input).toHaveAttribute('type', 'radio')
        }
    })

    test('the native input actually carries the group type attribute (checkbox)', async ({ page }) => {
        await openBench(page, SCENES.functional)
        const firstInput = group(page).locator('.origam-selection-control__input input').first()
        await expect(firstInput).toBeVisible({ timeout: 8000 })
        await expect(firstInput).toHaveAttribute('type', 'checkbox')
    })
})

// ─── Color ────────────────────────────────────────────────────────────────────

test.describe('OrigamSelectionControlGroup — Color', () => {
    test('color prop applies the color utility class to each control input', async ({ page }) => {
        // The color channel lives on `.origam-selection-control__input`, not on `__wrapper` (#496).
        await openBench(page, SCENES.design)
        await expect(group(page)).toBeVisible({ timeout: 8000 })
        await expect(group(page).locator('.origam-selection-control')).not.toHaveCount(0)
        const inputs = await group(page).locator('.origam-selection-control__input').evaluateAll(els =>
            els.map(el => el.className)
        )
        for (const cls of inputs) {
            expect(cls).toContain('origam--color-primary')
        }
    })
})

// ─── Density ──────────────────────────────────────────────────────────────────

test.describe('OrigamSelectionControlGroup — Density', () => {
    test('density class lands on child controls', async ({ page }) => {
        await openBench(page, SCENES.design)
        await expect(group(page)).toBeVisible({ timeout: 8000 })
        const childClasses = await group(page).locator('.origam-selection-control').evaluateAll(els =>
            els.map(el => el.className)
        )
        expect(childClasses.length).toBeGreaterThan(0)
        for (const cls of childClasses) {
            expect(cls).toMatch(/origam-selection-control--density-(default|compact|comfortable)/)
        }
    })

    test('changing density updates the modifier class', async ({ page }) => {
        await openBench(page, SCENES.design)
        await setProps(page, 'group', { density: 'compact' })
        await expect.poll(async () => group(page).locator('.origam-selection-control').evaluateAll(els =>
            els.map(el => el.className.includes('origam-selection-control--density-compact'))
        )).toEqual([true, true, true])
    })
})

// ─── Selection modifiers (inline / multiple) ───────────────────────────────────

test.describe('OrigamSelectionControlGroup — Selection modifiers', () => {
    test('toggling inline (Design Variant) still renders 3 controls', async ({ page }) => {
        await openBench(page, SCENES.design)
        await setProps(page, 'group', { inline: true })
        await expect(group(page).locator('.origam-selection-control')).toHaveCount(3)
    })

    test('toggling multiple (Functional Variant) still renders 3 controls', async ({ page }) => {
        await openBench(page, SCENES.functional)
        await setProps(page, 'group', { multiple: false })
        await expect(group(page).locator('.origam-selection-control')).toHaveCount(3)
    })
})

// ─── Icons ────────────────────────────────────────────────────────────────────

test.describe('OrigamSelectionControlGroup — Icons', () => {
    test('trueIcon/falseIcon Variant renders without errors', async ({ page }) => {
        await openBench(page, SCENES.design)
        await setProps(page, 'group', { trueIcon: MDI_ICONS.CHECK })
        await expect(group(page).locator('.origam-selection-control')).toHaveCount(3)
    })
})

// ─── States ───────────────────────────────────────────────────────────────────

test.describe('OrigamSelectionControlGroup — States', () => {
    test('disabled/readonly/error Variant renders controls without crash', async ({ page }) => {
        await openBench(page, SCENES.functional)
        await setProps(page, 'group', { disabled: true, error: true })
        await expect(group(page).locator('.origam-selection-control')).not.toHaveCount(0)
        await expect(group(page).locator('.origam-selection-control').first()).toHaveClass(/origam-selection-control--disabled/)
    })

    test('the native input actually reflects disabled via aria-disabled', async ({ page }) => {
        await openBench(page, SCENES.functional)
        await setProps(page, 'group', { disabled: true })
        await expect(group(page).locator('.origam-selection-control__input input').first()).toHaveAttribute('aria-disabled', 'true')
    })
})

// ─── Items prop ───────────────────────────────────────────────────────────────

test.describe('OrigamSelectionControlGroup — Items prop', () => {
    test('renders one control per items entry (3)', async ({ page }) => {
        // `:items` is only exercised combined with the custom #item slot ("Slots - Item").
        await openBench(page, SCENES.slotItem)
        await expect(group(page)).toBeVisible({ timeout: 8000 })
        await expect(group(page).locator('.origam-selection-control')).toHaveCount(3)
    })
})

// ─── Slot: default ────────────────────────────────────────────────────────────

test.describe('OrigamSelectionControlGroup — Slot: default', () => {
    test('renders explicit OrigamSelectionControl children', async ({ page }) => {
        await openBench(page, SCENES.slotDefault)
        await expect(group(page)).toBeVisible({ timeout: 8000 })
        await expect(group(page).locator('input[aria-label="Choice X"]')).toBeVisible()
        await expect(group(page).locator('input[aria-label="Choice Y"]')).toBeVisible()
        await expect(group(page).locator('input[aria-label="Choice Z"]')).toBeVisible()
    })
})

// ─── Slot: item ───────────────────────────────────────────────────────────────

test.describe('OrigamSelectionControlGroup — Slot: item', () => {
    test('custom item slot renders controls with the consumer-provided markup', async ({ page }) => {
        await openBench(page, SCENES.slotItem)
        await expect(group(page)).toBeVisible({ timeout: 8000 })
        await expect(group(page).locator('.origam-selection-control')).not.toHaveCount(0)
        // The custom #item template prefixes each label with its 1-based index.
        await expect(group(page)).toContainText('1. Alpha')
        await expect(group(page)).toContainText('2. Beta')
        await expect(group(page)).toContainText('3. Gamma')
    })
})

// ─── Emit: update:modelValue ──────────────────────────────────────────────────

test.describe('OrigamSelectionControlGroup — Emit: update:modelValue', () => {
    test('emit variant renders controls ready to fire', async ({ page }) => {
        await openBench(page, SCENES.emit)
        await expect(group(page)).toBeVisible({ timeout: 8000 })
        await expect(group(page).locator('.origam-selection-control')).toHaveCount(3)
    })

    test('checking a control fires update:modelValue (verified via the event log)', async ({ page }) => {
        await openBench(page, SCENES.emit)
        const inputA = group(page).locator('input[aria-label="Option A"]').first()
        await expect(inputA).toBeVisible({ timeout: 8000 })
        await inputA.click()
        await expect(inputA).toBeVisible()

        await expect(benchEvents(page).filter({ hasText: 'update:modelValue' })).toHaveCount(1)
    })
})

// ─── Playground ───────────────────────────────────────────────────────────────

test.describe('OrigamSelectionControlGroup — Default', () => {
    test('renders without errors', async ({ page }) => {
        await openBench(page, SCENES.playground)
        await expect(group(page)).toBeVisible({ timeout: 8000 })
        await expect(group(page).locator('.origam-selection-control')).toHaveCount(3)
    })
})
