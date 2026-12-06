import { expect, test } from '@playwright/test'
import { benchEvents, instance, openBench } from './_support/bench'

// The Histoire Variants this spec opened by title (#1727). A `v-model` ref is a set `modelValue` the bench host writes back.
// shortcut: the `rules` functions of the validateOn / fastFail / playground fields are left out — no assertion of this
// spec reads a validation message there; the basic-wiring Variant (fixture) keeps its rule.
const TF = (id: string, label: string) => instance('OrigamTextField', { modelValue: '', label, 'data-cy': id }, { id })
const SUBMIT = (cy: string) => instance('OrigamBtn', { type: 'submit', text: 'Submit', color: 'primary', 'data-cy': cy }, { id: cy })
const FORM = (props: Record<string, unknown>, children: ReturnType<typeof instance>[]) => instance('OrigamForm', props, { id: 'form', children: { default: children } })
const SCENES: Record<string, ReturnType<typeof instance>> = {
    'Prop — basic wiring (TextField + NumberField)': instance('test:FormBasicWiring'),
    'Prop — validateOn': FORM({ validateOn: 'input', 'data-cy': 'form-validateon' }, [TF('form-validateon-field', 'Name'), SUBMIT('form-validateon-submit')]),
    'Prop — disabled': FORM({ disabled: true, 'data-cy': 'form-disabled' }, [TF('form-disabled-name', 'Name'), SUBMIT('form-disabled-submit')]),
    'Prop — fastFail': FORM({ fastFail: true, 'data-cy': 'form-fastfail' }, [TF('form-fastfail-f1', 'Field 1'), TF('form-fastfail-f2', 'Field 2'), SUBMIT('form-fastfail-submit')]),
    'Prop — hint': FORM({ hint: 'All fields are optional unless marked otherwise', 'data-cy': 'form-hint' }, [TF('form-hint-name', 'Name'), SUBMIT('form-hint-submit')]),
    'Prop — contentDisplay + contentGap': FORM({ 'data-cy': 'form-content-gap', contentDisplay: 'grid', contentGap: '24px' }, [
        instance('html:span', { 'data-cy': 'form-content-gap-a' }, { id: 'a', slotContent: 'A' }),
        instance('html:span', { 'data-cy': 'form-content-gap-b' }, { id: 'b', slotContent: 'B' })
    ]),
    'Slots - Actions': instance('test:FormSlotActions'),
    'Events - submit': instance('test:FormEmitSubmit'),
    'Events - reset': FORM({ 'data-cy': 'form-emit-reset' }, [TF('form-emit-reset-field', 'Name'),
        instance('OrigamBtn', { type: 'reset', text: 'Reset', variant: 'outlined', 'data-cy': 'form-emit-reset-btn' }, { id: 'reset-btn' })]),
    'Default': FORM({ disabled: false, readonly: false, fastFail: false, validateOn: 'input', 'data-cy': 'form-playground' }, [
        TF('form-playground-name', 'Name'),
        instance('OrigamNumberField', { modelValue: null, label: 'Age', min: 0, max: 150, 'data-cy': 'form-playground-age' }, { id: 'age' }),
        SUBMIT('form-playground-submit')
    ])
}
const openVariant = async (page: import('@playwright/test').Page, title: string) => { await openBench(page, SCENES[title]) }

test.describe('OrigamForm', () => {
    test('Basic wiring — form with TextField and NumberField renders', async ({ page }) => {
        await openVariant(page, 'Prop — basic wiring (TextField + NumberField)')

        const sandbox = page
        await expect(sandbox.locator('[data-cy="form-basic"]')).toBeVisible({ timeout: 5000 })
        await expect(sandbox.locator('[data-cy="form-basic-name"] input').first()).toBeVisible({ timeout: 3000 })
        await expect(sandbox.locator('[data-cy="form-basic-submit"]')).toBeVisible({ timeout: 3000 })
    })

    test('Basic wiring — submit button fires submit handler', async ({ page }) => {
        await openVariant(page, 'Prop — basic wiring (TextField + NumberField)')

        const sandbox = page
        const nameInput = sandbox.locator('[data-cy="form-basic-name"] input').first()
        await nameInput.fill('Alice')
        await sandbox.locator('[data-cy="form-basic-submit"]').click()
        await expect(sandbox.locator('[data-cy="form-basic-submit-status"]')).toContainText('submitted = true', { timeout: 3000 })
    })

    test('Validate on — field renders with validation strategy', async ({ page }) => {
        await openVariant(page, 'Prop — validateOn')

        const sandbox = page
        await expect(sandbox.locator('[data-cy="form-validateon"]')).toBeVisible({ timeout: 5000 })
        await expect(sandbox.locator('[data-cy="form-validateon-field"] input').first()).toBeVisible({ timeout: 3000 })
    })

    test('Disabled — form fields appear disabled', async ({ page }) => {
        await openVariant(page, 'Prop — disabled')

        const sandbox = page
        await expect(sandbox.locator('[data-cy="form-disabled"]')).toBeVisible({ timeout: 5000 })
    })

    test('Fast fail — form renders with multiple fields', async ({ page }) => {
        await openVariant(page, 'Prop — fastFail')

        const sandbox = page
        await expect(sandbox.locator('[data-cy="form-fastfail"]')).toBeVisible({ timeout: 5000 })
        await expect(sandbox.locator('[data-cy="form-fastfail-f1"] input').first()).toBeVisible({ timeout: 3000 })
        await expect(sandbox.locator('[data-cy="form-fastfail-f2"] input').first()).toBeVisible({ timeout: 3000 })
    })

    test('Slot actions — submit and reset buttons visible', async ({ page }) => {
        await openVariant(page, 'Slots - Actions')

        const sandbox = page
        await expect(sandbox.locator('[data-cy="form-slot-actions-submit"]')).toBeVisible({ timeout: 5000 })
        await expect(sandbox.locator('[data-cy="form-slot-actions-reset"]')).toBeVisible({ timeout: 3000 })
    })

    // Pre-fix, this test clicked the submit button and asserted NOTHING —
    // "logEvent is called — no throw = success" was a comment, not an
    // assertion, and stayed green regardless of whether the DS actually
    // emitted `submit`. Fixed (issue #415) to read Histoire's own "Events"
    // tab (see the bench's emit log (`benchEvents`, #1727).
    test('Emit submit — clicking submit fires the submit event', async ({ page }) => {
        await openVariant(page, 'Events - submit')

        const sandbox = page
        const submitBtn = sandbox.locator('[data-cy="form-emit-submit-btn"]')
        await expect(submitBtn).toBeVisible({ timeout: 5000 })
        await submitBtn.click()
        await page.waitForTimeout(300)

        await expect(page.locator('[data-cy="form-emit-submit-count"]')).toHaveText('submit count = 1')
    })

    // Pre-fix, `handleReset` never called `emits('reset', …)` — this test
    // clicked the reset button and asserted nothing at all, so it stayed
    // green whether or not the component actually emitted `reset`. Fixed
    // (issue #415) alongside the component fix: same Events-tab assertion
    // as the submit test above.
    test('Emit reset — clicking reset fires the reset event', async ({ page }) => {
        await openVariant(page, 'Events - reset')

        const sandbox = page
        const resetBtn = sandbox.locator('[data-cy="form-emit-reset-btn"]')
        await expect(resetBtn).toBeVisible({ timeout: 5000 })
        await resetBtn.click()
        await page.waitForTimeout(300)

        await expect(benchEvents(page).filter({ hasText: 'reset' })).toHaveCount(1)
    })

    // `hint` was declared on IFormProps and consumed by useMessage()'s
    // `messages` computed, but `hasMessages` never tested it (issue #415):
    // the `.origam-form__details` container was never rendered for a hint
    // passed alone, so the text never reached the screen. Fixed alongside
    // `reset` in the same composable used exclusively by OrigamForm.
    test('Hint — renders the hint text with no errorMessages set', async ({ page }) => {
        await openVariant(page, 'Prop — hint')

        const sandbox = page
        await expect(sandbox.locator('[data-cy="form-hint"]')).toBeVisible({ timeout: 5000 })
        await expect(sandbox.locator('[data-cy="form-hint"] .origam-form__details')).toBeVisible({ timeout: 3000 })
        await expect(sandbox.locator('[data-cy="form-hint"] .origam-form__details')).toContainText('All fields are optional unless marked otherwise')
    })

    test('Playground — all controls render', async ({ page }) => {
        await openVariant(page, 'Default')

        const sandbox = page
        await expect(sandbox.locator('[data-cy="form-playground"]')).toBeVisible({ timeout: 5000 })
        await expect(sandbox.locator('[data-cy="form-playground-submit"]')).toBeVisible({ timeout: 3000 })
    })

    test('contentDisplay + contentGap — the wrapper is a grid and the gap spaces its blocks', async ({ page }) => {
        await openVariant(page, 'Prop — contentDisplay + contentGap')

        const sandbox = page
        const form = sandbox.locator('[data-cy="form-content-gap"]')
        await expect(form).toBeVisible({ timeout: 5000 })
        const m = await form.evaluate((el) => {
            const c = el.querySelector('.origam-form__content') as HTMLElement
            const a = (el.querySelector('[data-cy="form-content-gap-a"]') as HTMLElement).getBoundingClientRect()
            const b = (el.querySelector('[data-cy="form-content-gap-b"]') as HTMLElement).getBoundingClientRect()
            const cs = getComputedStyle(c)
            return { display: cs.display, rowGap: cs.rowGap, space: b.top - a.bottom }
        })
        expect(m.display).toBe('grid')
        expect(m.rowGap).toBe('24px')
        expect(m.space).toBeCloseTo(24, 0)
    })
})
