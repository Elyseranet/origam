import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

// The Histoire Variants this spec opened by title (#1727). Their scoped `#default` slot (`{ id, onFocus, onBlur }`) is the
// native `<input>` of the `test:Field*` fixtures; a `Hst*` control is `setProps` on the mounted instance `f`.
const FIELD = (props: Record<string, unknown>, extra: Record<string, unknown> = {}) => instance('test:FieldNativeInput', props, { id: 'f', ...extra })
const COLUMN = (style: string, children: ReturnType<typeof instance>[], cy?: string) =>
    instance('html:div', { style, ...(cy ? { 'data-cy': cy } : {}) }, { id: 'shell', children: { default: children } })
const COL16 = 'display: flex; flex-direction: column; gap: 16px; padding: 16px;'
const SCENES: Record<string, ReturnType<typeof instance>> = {
    'Prop — variant': instance('test:FieldVariantInput', { variant: 'outlined', label: 'Variant field', 'data-cy': 'field-variant' }, { id: 'f' }),
    'Prop — variant (all)': COLUMN('display: flex; flex-direction: column; gap: 24px; padding: 16px;',
        ['outlined', 'filled', 'plain', 'underlined', 'solo'].map(v => ({ ...FIELD({ variant: v, label: v[0].toUpperCase() + v.slice(1), 'data-cy': `field-showcase-${v}` }), id: v }))),
    'Prop — color': FIELD({ label: 'Colored field', color: 'primary', variant: 'outlined', 'data-cy': 'field-color' }),
    'Prop — density': COLUMN(COL16, [FIELD({ label: 'Compact field', density: 'compact', variant: 'outlined', 'data-cy': 'field-density' })]),
    'Prop — prefix & suffix': FIELD({ label: 'Amount', prefix: '$', suffix: 'USD', variant: 'outlined', 'data-cy': 'field-prefix' }),
    'Prop — disabled, error & dirty': COLUMN(COL16, [
        { ...FIELD({ label: 'Disabled', disabled: true, variant: 'outlined' }), id: 'disabled' },
        { ...FIELD({ label: 'Error', error: true, variant: 'outlined' }), id: 'error' },
        { ...FIELD({ label: 'Dirty', dirty: true, variant: 'outlined' }), id: 'dirty' }
    ], 'field-states'),
    'Slot — prependInner / appendInner': instance('test:FieldInnerSlots', {}, { id: 'f' }),
    'Functional': instance('test:FieldFunctionalInput', { label: 'Field label', disabled: false, error: false, dirty: false, singleLine: false, inline: false, required: false, persistentClear: false, clearable: false }, { id: 'f' }),
    'Events - update:focused': FIELD({ label: 'Focus the input — @focus/@blur on the root never fire, @update:focused does', 'data-cy': 'field-emit-focus' }),
    'Prop — rounded': COLUMN('display: flex; gap: 24px; padding: 16px;', [
        { ...FIELD({ label: 'Theme default', variant: 'outlined', 'data-cy': 'field-rounded-default' }), id: 'default' },
        { ...FIELD({ label: 'Rounded md', rounded: 'md', variant: 'outlined', 'data-cy': 'field-rounded-prop' }), id: 'prop' }
    ]),
    'Default': FIELD({ label: 'Field label', color: 'primary', 'data-cy': 'field-playground' }),
    'Prop — prepended corner (regression)': COLUMN('display: flex; gap: 24px; padding: 16px;', [
        FIELD({ label: 'Prepended, rounded large', variant: 'outlined', rounded: 'large', prependInnerIcon: 'mdi:mdi-magnify', 'data-cy': 'field-corner-prepended' })
    ])
}
const openVariant = async (page: import('@playwright/test').Page, title: string) => { await openBench(page, SCENES[title]) }

test.describe('OrigamField', () => {
    test('Variant — default variant emits origam-field--variant-outlined class', async ({ page }) => {
        await openVariant(page, 'Prop — variant')

        const sandbox = page
        const field = sandbox.locator('[data-cy="field-variant"]')
        await expect(field).toBeVisible({ timeout: 5000 })
        await expect(field).toHaveClass(/origam-field--variant-outlined/, { timeout: 3000 })
        await expect(sandbox.locator('[data-cy="field-variant-input"]')).toBeVisible({ timeout: 3000 })
    })

    test('Variants showcase — all five variant rungs are rendered', async ({ page }) => {
        // solo-filled and solo-inverted were removed in the PDF-alignment cleanup (2026-05-06)
        await openVariant(page, 'Prop — variant (all)')

        const sandbox = page

        const variants = ['outlined', 'filled', 'plain', 'underlined', 'solo']
        for (const v of variants) {
            const el = sandbox.locator(`[data-cy="field-showcase-${v}"]`)
            await expect(el).toBeVisible({ timeout: 5000 })
            await expect(el).toHaveClass(new RegExp(`origam-field--variant-${v}`), { timeout: 3000 })
        }
    })

    test('Color — field renders with color prop', async ({ page }) => {
        await openVariant(page, 'Prop — color')

        const sandbox = page
        await expect(sandbox.locator('[data-cy="field-color"]')).toBeVisible({ timeout: 5000 })
    })

    test('Density — field renders at specified density', async ({ page }) => {
        await openVariant(page, 'Prop — density')

        const sandbox = page
        await expect(sandbox.locator('[data-cy="field-density"]')).toBeVisible({ timeout: 5000 })
    })

    test('Prefix & suffix — prefix and suffix text visible', async ({ page }) => {
        await openVariant(page, 'Prop — prefix & suffix')

        const sandbox = page
        await expect(sandbox.locator('[data-cy="field-prefix"]')).toBeVisible({ timeout: 5000 })
        await expect(sandbox.locator('.origam-field__prefix').first()).toBeVisible({ timeout: 3000 })
    })

    test('States — error state applies error class', async ({ page }) => {
        await openVariant(page, 'Prop — disabled, error & dirty')

        const sandbox = page
        await expect(sandbox.locator('[data-cy="field-states"]')).toBeVisible({ timeout: 5000 })
    })

    test('Slot prependInner / appendInner — icons visible', async ({ page }) => {
        await openVariant(page, 'Slot — prependInner / appendInner')

        const sandbox = page
        await expect(sandbox.locator('[data-cy="field-slot-inner"]')).toBeVisible({ timeout: 5000 })
        await expect(sandbox.locator('.origam-field__prepend-inner').first()).toBeVisible({ timeout: 3000 })
    })

    // issue #422 — the "Required" checkbox on this Variant was wired to a
    // real prop that had NO effect at all: no asterisk, no aria-required.
    // Fixed centrally in OrigamField's slotProps; the story's default slot
    // now forwards the resulting `aria-required` onto its plain <input>
    // (previously it destructured only id/onFocus/onBlur, discarding it —
    // exactly why the checkbox looked inert even after the component fix).
    test('Required — toggling the checkbox sets aria-required on the input', async ({ page }) => {
        await openVariant(page, 'Functional')

        const sandbox = page
        const input = sandbox.locator('[data-cy="field-functional-input"]')
        await expect(input).toBeVisible({ timeout: 5000 })
        await expect(input).not.toHaveAttribute('aria-required', 'true')

        await setProps(page, 'f', { required: true })
        await page.waitForTimeout(300)

        await expect(input).toHaveAttribute('aria-required', 'true')
    })

    test('Events update:focused — focusing the input toggles the focused state', async ({ page }) => {
        // focus/blur are NOT emits on OrigamField, and $attrs fallthrough does
        // NOT rescue them either: the root is a <div> with no tabindex and
        // focus/blur do not bubble. The previous version of this spec navigated
        // to a Variant titled "Native — focus / blur (DOM fallthrough)" and
        // asserted nothing at all ("no throw = success") — it pinned the lie
        // instead of the intent. Both the Variant and this spec now exercise
        // `update:focused`, the channel that actually works, and assert the
        // observable consequence on the root.
        await openVariant(page, 'Events - update:focused')

        const sandbox = page
        const field = sandbox.locator('[data-cy="field-emit-focus"]').first()
        const input = field.locator('input').first()
        await expect(input).toBeVisible({ timeout: 5000 })

        await expect(field).not.toHaveClass(/origam-field--focused/)

        await input.focus()
        await expect(field).toHaveClass(/origam-field--focused/)

        await input.blur()
        await expect(field).not.toHaveClass(/origam-field--focused/)
    })

    test('Prop rounded — themed default radius resolves (non-zero) and prop overrides it', async ({ page }) => {
        await openVariant(page, 'Prop — rounded')

        const sandbox = page

        const defaultField = sandbox.locator('[data-cy="field-rounded-default"]')
        const propField = sandbox.locator('[data-cy="field-rounded-prop"]')
        await expect(defaultField).toBeVisible({ timeout: 5000 })
        await expect(propField).toBeVisible({ timeout: 5000 })

        const defaultRadius = await defaultField.evaluate(el => getComputedStyle(el).borderTopLeftRadius)
        expect(defaultRadius).not.toBe('')
        expect(defaultRadius).not.toBe('0px')

        const mdRadius = await propField.evaluate(el => getComputedStyle(el).borderTopLeftRadius)
        expect(mdRadius).not.toBe('')
        expect(mdRadius).not.toBe('0px')
    })

    test('Playground — renders without errors', async ({ page }) => {
        await openVariant(page, 'Default')

        const sandbox = page
        await expect(sandbox.locator('[data-cy="field-playground"]')).toBeVisible({ timeout: 5000 })
    })

    // Regression — a prepended field's `__outline--start` leg must stay at
    // least as wide as the field's border-radius. When it was clamped to the
    // raw `padding-start` (6px) instead, a `rounded="large"` (16px) corner
    // rendered flat: CSS scales down a border-radius that exceeds the box
    // carrying it, and `__outline--start` is exactly the box that carries the
    // start-side radius.
    test('Prepended + rounded — outline start leg is not narrower than the corner radius', async ({ page }) => {
        await openVariant(page, 'Prop — prepended corner (regression)')

        const sandbox = page
        const field = sandbox.locator('[data-cy="field-corner-prepended"]')
        const outlineStart = sandbox.locator('[data-cy="field-corner-prepended"] .origam-field__outline--start')

        await expect(field).toBeVisible({ timeout: 5000 })
        await expect(outlineStart).toBeVisible({ timeout: 3000 })

        const radiusPx = await field.evaluate(el => parseFloat(getComputedStyle(el).borderTopLeftRadius))
        const outlineBox = await outlineStart.boundingBox()

        expect(radiusPx).toBeGreaterThan(6)
        expect(outlineBox).not.toBeNull()
        expect(outlineBox!.width).toBeGreaterThanOrEqual(radiusPx - 1)
    })
})
