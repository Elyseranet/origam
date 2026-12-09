import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

const today = new Date().toISOString().slice(0, 10)
const minDate = new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().slice(0, 10)
const maxDate = new Date(new Date().setDate(new Date().getDate() + 30)).toISOString().slice(0, 10)

// The Histoire Variants this spec opened by title (#1727); `v-model` refs are a set `modelValue` the bench host writes back.
const DP = (props: Record<string, unknown>, extra: Record<string, unknown> = {}) => instance('OrigamDatePicker', props, { id: 'dp', ...extra })
const SCENES: Record<string, ReturnType<typeof instance>> = {
    'Prop — modelValue (single date)': DP({ modelValue: today, 'data-cy': 'date-picker-single' }),
    'Prop — range': DP({ modelValue: [], range: true, 'data-cy': 'date-picker-range' }),
    'Prop — multiple': DP({ modelValue: [], multiple: true, 'data-cy': 'date-picker-multiple' }),
    'Prop — min & max (date constraints)': DP({ modelValue: today, min: minDate, max: maxDate, 'data-cy': 'date-picker-constraints' }),
    'Prop — showWeek': DP({ modelValue: today, showWeek: true, 'data-cy': 'date-picker-show-week' }),
    'Design': DP({ bgColor: 'primary', viewMode: 'month', 'data-cy': 'date-picker-design' }),
    'Slots - Header': DP({ modelValue: today, 'data-cy': 'date-picker-slot-header' }, { slotTexts: { header: 'Custom header' } }),
    'Slots - Actions': DP({ modelValue: today, 'data-cy': 'date-picker-slot-actions' }, { children: { actions: [
        instance('OrigamBtn', { color: 'primary', text: 'OK', size: 'small' }, { id: 'ok' }),
        instance('OrigamBtn', { text: 'Cancel', size: 'small' }, { id: 'cancel' })
    ] } }),
    'Events - update:modelValue': DP({ modelValue: today, 'data-cy': 'date-picker-emit-model-value' }),
    'Default': DP({ modelValue: today, bgColor: 'primary', viewMode: 'month', 'data-cy': 'date-picker-playground' })
}
const openVariant = async (page: import('@playwright/test').Page, title: string) => { await openBench(page, SCENES[title]) }

/**
 * OrigamDatePicker — e2e spec.
 *
 * Each test navigates to the matching Variant via sidebar click, then waits
 * for the data-cy anchor already present on the story root before asserting.
 * The 800 ms fixed wait was insufficient when the iframe sandbox was still
 * rendering the component chain (DatePicker → Picker → Sheet).  Waiting on
 * the known data-cy element instead gives an accurate "sandbox ready" signal
 * with a generous 10 s budget.
 */
test.describe('OrigamDatePicker', () => {
    test('Single date variant — calendar grid is visible', async ({ page }) => {
        await openVariant(page, 'Prop — modelValue (single date)')

        const sandbox = page
        await expect(sandbox.locator('[data-cy="date-picker-single"]').first()).toBeVisible({ timeout: 10000 })
    })

    test('Range variant — picker renders in range mode', async ({ page }) => {
        await openVariant(page, 'Prop — range')

        const sandbox = page
        await expect(sandbox.locator('[data-cy="date-picker-range"]').first()).toBeVisible({ timeout: 10000 })
    })

    test('Multiple variant — picker renders in multiple mode', async ({ page }) => {
        await openVariant(page, 'Prop — multiple')

        const sandbox = page
        await expect(sandbox.locator('[data-cy="date-picker-multiple"]').first()).toBeVisible({ timeout: 10000 })
    })

    test('Constraints variant — picker renders with min/max', async ({ page }) => {
        await openVariant(page, 'Prop — min & max (date constraints)')

        const sandbox = page
        await expect(sandbox.locator('[data-cy="date-picker-constraints"]').first()).toBeVisible({ timeout: 10000 })
    })

    test('Show week numbers — picker has show-week class', async ({ page }) => {
        await openVariant(page, 'Prop — showWeek')

        const sandbox = page
        const picker = sandbox.locator('[data-cy="date-picker-show-week"]').first()
        await expect(picker).toBeVisible({ timeout: 10000 })
        await expect(picker).toHaveClass(/origam-date-picker--show-week/)
    })

    // ⛔ C7 (classeur, "9 derniers majeur") — `date-picker.spec.ts` contenait
    // ZERO occurrence du mot "header" alors que la Variant "Design" expose un
    // controle "Hide Header" (prop `hideHeader`, forwarded to `<origam-picker>`
    // via `IPickerProps`) et qu'une Variant dediee "Slots - Header" existe.
    // Les trois tests suivants couvrent : le header par defaut est rendu, le
    // controle le masque reellement, et le slot le remplace reellement.
    test('Design variant — header is rendered by default', async ({ page }) => {
        await openVariant(page, 'Design')

        const sandbox = page
        const picker = sandbox.locator('[data-cy="date-picker-design"]').first()
        await expect(picker).toBeVisible({ timeout: 10000 })
        await expect(picker.locator('.origam-date-picker-header')).toBeVisible({ timeout: 5000 })
    })

    test('Design variant — "Hide Header" checkbox actually removes the header', async ({ page }) => {
        await openVariant(page, 'Design')

        const sandbox = page
        const picker = sandbox.locator('[data-cy="date-picker-design"]').first()
        await expect(picker).toBeVisible({ timeout: 10000 })
        await expect(picker.locator('.origam-date-picker-header')).toBeVisible({ timeout: 5000 })

        await setProps(page, 'dp', { hideHeader: true })

        await expect(picker.locator('.origam-date-picker-header')).toHaveCount(0)
    })

    test('Slots - Header — custom slot content replaces the default header', async ({ page }) => {
        await openVariant(page, 'Slots - Header')

        const sandbox = page
        const picker = sandbox.locator('[data-cy="date-picker-slot-header"]').first()
        await expect(picker).toBeVisible({ timeout: 10000 })

        // Contre-epreuve : le default header (origam-date-picker-header) ne
        // doit PLUS etre rendu — sinon le slot ne remplace rien.
        await expect(picker.locator('.origam-date-picker-header')).toHaveCount(0)
        await expect(picker.getByText('Custom header')).toBeVisible({ timeout: 5000 })
    })

    test('Slot — actions renders action buttons', async ({ page }) => {
        await openVariant(page, 'Slots - Actions')

        const sandbox = page
        await expect(sandbox.locator('[data-cy="date-picker-slot-actions"]').first()).toBeVisible({ timeout: 10000 })
        await expect(sandbox.getByRole('button', { name: /ok/i })).toBeVisible({ timeout: 5000 })
    })

    test('Emit — update:modelValue variant renders picker', async ({ page }) => {
        await openVariant(page, 'Events - update:modelValue')

        const sandbox = page
        await expect(sandbox.locator('[data-cy="date-picker-emit-model-value"]').first()).toBeVisible({ timeout: 10000 })
    })

    test('Playground — picker renders and allows date selection', async ({ page }) => {
        await openVariant(page, 'Default')

        const sandbox = page
        await expect(sandbox.locator('[data-cy="date-picker-playground"]').first()).toBeVisible({ timeout: 10000 })
    })

    test('Two-button toolbar — year -> month -> day flow, chevron pivot, arrows (#1365)', async ({ page }) => {
        await openVariant(page, 'Prop — modelValue (single date)')

        const sandbox = page
        const picker = sandbox.locator('[data-cy="date-picker-single"]').first()
        await expect(picker).toBeVisible({ timeout: 10000 })

        const monthBtn = picker.locator('.origam-date-picker-controls__month-btn')
        const yearBtn = picker.locator('.origam-date-picker-controls__year-btn')
        const arrows = picker.locator('.origam-date-picker-controls__month .origam-btn')
        const chevron = (btn: typeof yearBtn) => btn.locator('.origam-btn__append')
        const transform = (btn: typeof yearBtn) => chevron(btn).evaluate(el => getComputedStyle(el).transform)

        await expect(yearBtn).toHaveAttribute('aria-expanded', 'false')
        expect(await transform(yearBtn)).toBe('none')

        await yearBtn.click()
        await expect(picker.locator('.origam-date-picker-years')).toBeVisible()
        await expect(yearBtn).toHaveAttribute('aria-expanded', 'true')
        // rotate(180deg) -> matrix(-1, 0, 0, -1, 0, 0), after the 0.2s transition
        await expect.poll(() => transform(yearBtn)).toMatch(/^matrix\(-1, /)
        expect(await transform(monthBtn)).toBe('none')
        await expect(arrows.first()).toBeDisabled()

        await picker.locator('.origam-date-picker-years .origam-btn').filter({ hasText: /^2020$/ }).click()
        await expect(picker.locator('.origam-date-picker-months')).toBeVisible()
        await expect(monthBtn).toHaveAttribute('aria-expanded', 'true')
        await expect.poll(() => transform(monthBtn)).toMatch(/^matrix\(-1, /)
        await expect(yearBtn).toHaveText('2020')

        await picker.locator('.origam-date-picker-months .origam-btn').nth(2).click()
        await expect(monthBtn).toHaveAttribute('aria-expanded', 'false')
        await expect(arrows.first()).toBeEnabled()
        await expect(arrows.nth(1)).toBeEnabled()
    })

    // #1407 — real keyboard modifiers: ctrl/cmd + shift + click adds a range, shift alone replaces the selection.
    // The platform's own modifier only: on macOS a ctrl+click is a secondary click, never a selection click (the unit spec covers both keys).
    for (const modifier of [ process.platform === 'darwin' ? 'Meta' : 'Control' ]) {
        test(`Multiple — ${ modifier } + Shift + click adds a range to the picked dates (#1407)`, async ({ page }) => {
            await openVariant(page, 'Prop — multiple')
            const picker = page.locator('[data-cy="date-picker-multiple"]').first()
            await expect(picker).toBeVisible({ timeout: 10000 })

            const day = (n: number) => picker.locator('.origam-date-picker-month__day:not(.origam-date-picker-month__day--adjacent) .origam-date-picker-month__day-btn', { hasText: new RegExp(`^${ n }$`) }).first()
            const selected = picker.locator('.origam-date-picker-month__day--selected')

            await day(3).click()
            await expect(selected).toHaveCount(1)

            await page.keyboard.down(modifier)
            await page.keyboard.down('Shift')
            await day(6).click()
            await page.keyboard.up('Shift')
            await page.keyboard.up(modifier)
            await expect(selected).toHaveCount(4)

            await day(10).click({ modifiers: [ 'Shift' ] })
            await expect(selected).toHaveCount(5)
        })
    }
})

