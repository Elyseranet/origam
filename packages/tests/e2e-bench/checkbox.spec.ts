import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * OrigamCheckbox — e2e spec
 *
 * ## Story Variants (0-based index)
 *
 *   Index → Titre
 *     0  → Design       init: { label: 'Checkbox', color: 'primary' }
 *     1  → State        init: { color: 'primary' }
 *     2  → Functional   init: disabled/readonly/indeterminate/error all false
 *     3  → Events - update:modelValue
 *     4  → Events - focus & blur
 *     5  → Events - click:label
 *     6  → Slots - Default   ⚠ slot #default REPLACES origam-input__control entirely
 *                              → no input[type=checkbox] in DOM
 *     7  → Slots - Label
 *     8  → Slots - Input     ⚠ slot #input REPLACES input[type=checkbox] with a <div>
 *     9  → Default (playground)  init: { label: 'Accept terms', color: 'primary' }
 *
 * ## DOM structure
 *
 *   .origam-checkbox (.origam-input)
 *     └─ .origam-input__control
 *         └─ .origam-checkbox-btn (.origam-selection-control)
 *             └─ .origam-selection-control__wrapper
 *                 └─ .origam-selection-control__input  (.origam--color-primary for color=primary)
 *                     └─ input[type=checkbox]        ← toggle target
 *             └─ .origam-selection-control__label
 *                 └─ .origam-label
 *
 * ## STORY_ID
 *   components-stories-checkbox-origamcheckbox-story-vue
 */

// Scenes = the Histoire Variants this spec used to open by index (#1727). `test:ModelEcho` is the
// `<origam-checkbox v-model/><div>value = …</div>` pair, `test:CheckboxSlotInput` the scoped `#input` slot.
const CB = (props: Record<string, unknown> = {}, extra: Record<string, unknown> = {}) => instance('OrigamCheckbox', props, extra)
const ECHO = (props: Record<string, unknown>, extra: Record<string, unknown> = {}) => instance('test:ModelEcho', { is: 'OrigamCheckbox', ...props }, extra)
const SCENES = [
    CB({ label: 'Checkbox', color: 'primary' }),
    CB({ color: 'primary', label: 'Checkbox' }),
    ECHO({ label: 'Checkbox' }),
    ECHO({ label: 'Toggle me' }),
    CB({ label: 'Focus & blur me' }),
    CB({ label: 'Click the label' }),
    CB({}, { children: { default: [instance('html:span', {}, { id: 'custom', slotContent: 'Custom slot content' })] } }),
    ECHO({}, { slotTexts: { label: 'I agree to the terms of service' } }),
    instance('test:CheckboxSlotInput'),
    ECHO({ label: 'Accept terms', color: 'primary' })
]

test.describe('OrigamCheckbox', () => {
    test.setTimeout(45000)

    // ------------------------------------------------------------------ //
    // DESIGN (index 0)                                                     //
    // init: { label: 'Checkbox', color: 'primary' }                       //
    // ------------------------------------------------------------------ //

    test.describe('Design', () => {
        test('renders the checkbox root with BEM class origam-checkbox', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            const root = sandbox.locator('.origam-checkbox').first()
            await expect(root).toBeVisible({ timeout: 12000 })
        })

        test('density=default class is present on the root', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            const root = sandbox.locator('.origam-checkbox').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            await expect(root).toHaveClass(/origam-input--density-default/)
        })

        test('color=primary applies origam--color-primary on the control input', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('.origam-selection-control__input').first()
            await expect(input).toHaveClass(/origam--color-primary/)
        })

        test('label prop renders the label text "Checkbox"', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-label').first()).toContainText('Checkbox')
        })

        test('input has aria-label="Checkbox"', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('input[type=checkbox]').first()
            await expect(input).toHaveAttribute('aria-label', 'Checkbox')
        })

        test('input is not checked in initial state (modelValue=false)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('input[type=checkbox]').first()
            await expect(input).not.toBeChecked()
        })

        test('input has aria-disabled="false" by default', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('input[type=checkbox]').first()
            await expect(input).toHaveAttribute('aria-disabled', 'false')
        })
    })

    // ------------------------------------------------------------------ //
    // STATE (index 1)                                                      //
    // init: { color: 'primary' }                                          //
    // ------------------------------------------------------------------ //

    test.describe('State', () => {
        test('renders the checkbox with color=primary on the control input', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[1])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('.origam-selection-control__input').first()
            await expect(input).toHaveClass(/origam--color-primary/)
        })

        test('resting state: input is not checked', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[1])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('input[type=checkbox]').first()
            await expect(input).not.toBeChecked()
        })
    })

    // ------------------------------------------------------------------ //
    // FUNCTIONAL (index 2)                                                 //
    // init: all functional flags false                                     //
    // ------------------------------------------------------------------ //

    test.describe('Functional', () => {
        test('initial value is false (value div shows "value = false")', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[2])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            const valueDiv = sandbox.locator('div').filter({ hasText: /^value =/ }).first()
            await expect(valueDiv).toContainText('value = false')
        })

        test('input is not disabled by default', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[2])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('input[type=checkbox]').first()
            await expect(input).toHaveAttribute('aria-disabled', 'false')
            const isDisabled = await input.evaluate((el: HTMLInputElement) => el.disabled)
            expect(isDisabled).toBe(false)
        })

        test('input is not checked by default', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[2])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('input[type=checkbox]').first()
            await expect(input).not.toBeChecked()
        })

        test('input is not indeterminate by default', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[2])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('input[type=checkbox]').first()
            const isIndeterminate = await input.evaluate((el: HTMLInputElement) => el.indeterminate)
            expect(isIndeterminate).toBe(false)
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS - update:modelValue (index 3)                                 //
    // ------------------------------------------------------------------ //

    test.describe('Events - update:modelValue', () => {
        test('clicking the input toggles checked state from false to true', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[3])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('input[type=checkbox]').first()
            await expect(input).not.toBeChecked()
            await input.click()
            await expect(input).toBeChecked()
        })

        test('toggling updates the value div from false to true', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[3])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            const valueDiv = sandbox.locator('div').filter({ hasText: /^value =/ }).first()
            await expect(valueDiv).toContainText('value = false')
            const input = sandbox.locator('input[type=checkbox]').first()
            await input.click()
            await expect(valueDiv).toContainText('value = true')
        })

        test('second click toggles back to unchecked', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[3])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('input[type=checkbox]').first()
            await input.click()
            await expect(input).toBeChecked()
            await input.click()
            await expect(input).not.toBeChecked()
        })

        test('renders label "Toggle me"', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[3])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-label').first()).toContainText('Toggle me')
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS - focus & blur (index 4)                                      //
    // logEvent side-effects are Histoire-internal and not assertable       //
    // headlessly; we assert the input is focusable and keyboard-accessible //
    // ------------------------------------------------------------------ //

    test.describe('Events - focus & blur', () => {
        test('renders label "Focus & blur me"', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[4])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-label').first()).toContainText('Focus & blur me')
        })

        test('input is keyboard-focusable (focus does not throw)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[4])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('input[type=checkbox]').first()
            await input.focus()
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS - click:label (index 5)                                       //
    // logEvent is not assertable headlessly; we assert the label renders  //
    // and clicking it does not throw                                       //
    // ------------------------------------------------------------------ //

    test.describe('Events - click:label', () => {
        test('renders label "Click the label"', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[5])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-label').first()).toContainText('Click the label')
        })

        test('clicking the label area does not throw', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[5])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            // Click the wrapper div — origam-selection-control__label intercepts pointer
            // events on the inner origam-label; clicking the wrapper achieves the same
            // label-click behaviour.
            const labelWrapper = sandbox.locator('.origam-selection-control__label').first()
            await labelWrapper.click()
        })
    })

    // ------------------------------------------------------------------ //
    // SLOTS - Default (index 6)                                            //
    //                                                                      //
    // ⚠ The #default slot REPLACES the origam-input__control entirely:    //
    //   origam-selection-control, origam-checkbox-btn, and                //
    //   input[type=checkbox] are NOT rendered. Only the custom slot        //
    //   content is rendered inside origam-input__control.                 //
    // ------------------------------------------------------------------ //

    test.describe('Slots - Default', () => {
        test('renders the checkbox root (.origam-checkbox) without the native input', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[6])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('input[type=checkbox]')).toHaveCount(0)
        })

        test('custom slot content "Custom slot content" is rendered', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[6])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-input__control span').first()).toContainText('Custom slot content')
        })
    })

    // ------------------------------------------------------------------ //
    // SLOTS - Label (index 7)                                              //
    // ------------------------------------------------------------------ //

    test.describe('Slots - Label', () => {
        test('renders the native input (slot #label does not remove the input)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[7])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('input[type=checkbox]').first()).toBeAttached()
        })

        test('slot label renders a custom span with "I agree to"', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[7])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            const labelArea = sandbox.locator('.origam-selection-control__label')
            await expect(labelArea).toContainText('I agree to')
        })

        test('value div shows initial value = false', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[7])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            const valueDiv = sandbox.locator('div').filter({ hasText: /^value =/ }).first()
            await expect(valueDiv).toContainText('value = false')
        })
    })

    // ------------------------------------------------------------------ //
    // SLOTS - Input (index 8)                                              //
    //                                                                      //
    // ⚠ The #input slot REPLACES input[type=checkbox] with a custom <div>.//
    //   The component passes inputProps (id, type, aria-*, disabled, etc) //
    //   to the div via v-bind="inputProps". We assert the div is present   //
    //   with the expected attributes and that no native input is rendered. //
    // ------------------------------------------------------------------ //

    test.describe('Slots - Input', () => {
        test('renders the checkbox root (.origam-checkbox)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[8])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
        })

        test('no native input[type=checkbox] in DOM (slot replaces it)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[8])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('input[type=checkbox]')).toHaveCount(0)
        })

        test('custom div slot has type="checkbox" attribute forwarded by inputProps', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[8])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            const customInput = sandbox.locator('.origam-selection-control__input div[type=checkbox]').first()
            await expect(customInput).toBeAttached()
        })

        test('value div shows initial value = false', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[8])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            const valueDiv = sandbox.locator('div').filter({ hasText: /^value =/ }).first()
            await expect(valueDiv).toContainText('value = false')
        })
    })

    // ------------------------------------------------------------------ //
    // DEFAULT — playground (index 9)                                       //
    // init: { label: 'Accept terms', color: 'primary' }                   //
    // ------------------------------------------------------------------ //

    test.describe('Default (playground)', () => {
        test('renders checkbox root with color=primary', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[9])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('.origam-selection-control__input').first()
            await expect(input).toHaveClass(/origam--color-primary/)
        })

        test('renders label "Accept terms"', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[9])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-label').first()).toContainText('Accept terms')
        })

        test('value div shows initial value = false', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[9])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            const valueDiv = sandbox.locator('div').filter({ hasText: /^value =/ }).first()
            await expect(valueDiv).toContainText('value = false')
        })

        test('toggle updates the value div to true', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[9])
            await expect(sandbox.locator('.origam-checkbox').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('input[type=checkbox]').first()
            await input.click()
            const valueDiv = sandbox.locator('div').filter({ hasText: /^value =/ }).first()
            await expect(valueDiv).toContainText('value = true')
        })
    })

    // #1905 — fall-through attrs changed AFTER mount must reach the native control
    test('attrs set after mount reach the native control', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamCheckbox', {"id": "attrs-1905"}, { id: 'attrs-1905' }))
        const el = sandbox.locator('input[type="checkbox"]').first()
        await expect(el).toBeAttached({ timeout: 12000 })
        await expect(el).not.toHaveAttribute('aria-invalid', /.*/)
        await setProps(page, 'attrs-1905', {"aria-invalid": "true"})
        await expect(el).toHaveAttribute('aria-invalid', /true/)
    })
})
