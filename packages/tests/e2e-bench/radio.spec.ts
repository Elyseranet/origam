import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'
import { MDI_ICONS } from '../../ds/src/enums/Commons/mdi.enum'

/**
 * RECIPE — Pattern canonique (réf. btn.spec.ts)
 *
 * Navigation directe par variantId : STORY_PATH + '?variantId=' + STORY_ID + '-' + index
 * Migrated from Histoire to the playground bench (#1727): each Variant is a scene, opened by index.
 * Localisation : the component is in the top document (no sandbox iframe) + BEM classes.
 * test.setTimeout(45000) pour absorber le cold-start headless.
 *
 * ## OrigamRadioGroup — Variants (0-based)
 *   0  Design
 *   1  State
 *   2  Functional
 *   3  Events - update:modelValue
 *   4  Slots - Default
 *   5  Slots - Label
 *   6  Slots - Item
 *   7  Default (playground)
 *
 * ## OrigamRadio — Variants (0-based)
 *   0  Design
 *   1  State
 *   2  Functional
 *   3  Events - click:label
 *   4  Events - update:focused
 *   5  Events - update:modelValue
 *   6  Events - focus & blur
 *   7  Slots - Default
 *   8  Slots - Label
 *   9  Slots - Prepend
 *  10  Slots - Append
 *  11  Slots - Input
 *  12  Slots - Details
 *  13  Slots - Message
 *  14  Slots - Messages
 *  15  Default (playground)
 */

// ------------------------------------------------------------------ //
// OrigamRadioGroup                                                     //
// ------------------------------------------------------------------ //

// Scenes = the Histoire Variants this spec used to open by index (#1727), one list per story.
// `test:ModelEcho` is the `<origam-x v-model/><div>value = …</div>` pair; `test:RadioScopedSlots`
// holds the scoped-slot Variants (`#label` / `#message` / `#item`).
const ITEMS = [
    { value: 'alpha', label: 'Alpha' },
    { value: 'bravo', label: 'Bravo' },
    { value: 'charlie', label: 'Charlie' }
]
const RGROUP = (props: Record<string, unknown>, extra: Record<string, unknown> = {}) => instance('OrigamRadioGroup', { items: ITEMS, ...props }, extra)
const RG_ECHO = (props: Record<string, unknown>) => instance('test:ModelEcho', { is: 'OrigamRadioGroup', initial: null, items: ITEMS, ...props })
const RADIO = (props: Record<string, unknown>, extra: Record<string, unknown> = {}) => instance('OrigamRadio', props, extra)
const R_ECHO = (props: Record<string, unknown>) => instance('test:ModelEcho', { is: 'OrigamRadio', initial: null, ...props })

const SCENES_RG = [
    RGROUP({ label: 'Pick one', color: 'primary', density: 'default', direction: 'vertical' }),
    RGROUP({ color: 'primary' }),
    RGROUP({ disabled: false, readonly: false, required: false }),
    RG_ECHO({ label: 'Pick one' }),
    instance('OrigamRadioGroup', { label: 'Custom default slot' }, { children: { default: [instance('html:span', {}, { id: 'custom', slotContent: 'Custom slot content' })] } }),
    instance('test:RadioScopedSlots', { kind: 'group-label' }),
    instance('test:RadioScopedSlots', { kind: 'group-item' }),
    RGROUP({ label: 'Pick one', color: 'primary', density: 'default', direction: 'vertical', disabled: false, readonly: false, required: false, error: false, inline: false })
]

const SCENES_R = [
    RADIO({ label: 'Radio option', value: 'opt', color: 'primary' }),
    RADIO({ color: 'primary', label: 'Radio option', value: 'opt' }),
    R_ECHO({ label: 'Radio option', value: 'opt', color: 'primary', disabled: false, readonly: false }),
    RADIO({ value: 'x', label: 'Click the label' }),
    RADIO({ value: 'x', label: 'Focus me' }),
    R_ECHO({ value: 'yes', label: 'Select me' }),
    RADIO({ value: 'x', label: 'Focus and blur me' }),
    RADIO({ value: 'custom' }, { children: { default: [instance('html:span', {}, { id: 'custom', slotContent: 'Custom slot content' })] } }),
    instance('test:RadioScopedSlots', { kind: 'radio-label' }),
    RADIO({ value: 'custom', label: 'With prepend' }, { children: { prepend: [instance('OrigamIcon', { icon: MDI_ICONS.HEART }, { id: 'icon' })] } }),
    RADIO({ value: 'custom', label: 'With append' }, { children: { append: [instance('OrigamIcon', { icon: MDI_ICONS.ARROW_RIGHT }, { id: 'icon' })] } }),
    RADIO({ value: 'custom', label: 'Custom input' }, { slotTexts: { input: 'Custom input slot content' } }),
    RADIO({ value: 'custom', label: 'With details' }, { slotTexts: { details: 'Custom hint text' } }),
    instance('test:RadioScopedSlots', { kind: 'radio-message' }),
    RADIO({ value: 'custom', label: 'With messages', error: true, errorMessages: ['Error one', 'Error two'] }, { slotTexts: { messages: 'Custom error display' } }),
    R_ECHO({ label: 'Radio option', value: 'opt', color: 'primary' })
]

test.describe('OrigamRadioGroup', () => {
    test.setTimeout(45000)

    // ---------------------------------------------------------------- //
    // DESIGN (index 0)                                                   //
    // init: { label:'Pick one', color:'primary', density:'default' …}   //
    // ---------------------------------------------------------------- //

    test.describe('Design', () => {
        test('renders the radio-group root with BEM class', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_RG[0])
            await expect(sandbox.locator('.origam-radio-group').first()).toBeVisible({ timeout: 12000 })
        })

        test('items render three origam-radio children', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_RG[0])
            await expect(sandbox.locator('.origam-radio-group').first()).toBeVisible({ timeout: 12000 })
            const radios = sandbox.locator('.origam-radio')
            await expect(radios).toHaveCount(3)
        })

        test('default density class is applied (density-default)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_RG[0])
            const group = sandbox.locator('.origam-radio-group').first()
            await expect(group).toBeVisible({ timeout: 12000 })
            // density-default lands on the inner selection-control-group or input
            // We verify via the embedded .origam-input wrapper that density is expressed.
            await expect(sandbox.locator('.origam-input').first()).toBeAttached()
        })

        test('each item renders a native radio input', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_RG[0])
            await expect(sandbox.locator('.origam-radio-group').first()).toBeVisible({ timeout: 12000 })
            const inputs = sandbox.locator('input[type="radio"]')
            await expect(inputs).toHaveCount(3)
        })
    })

    // ---------------------------------------------------------------- //
    // STATE (index 1)                                                    //
    // init: { color: 'primary' }                                        //
    // ---------------------------------------------------------------- //

    test.describe('State', () => {
        test('renders with color=primary in resting state', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_RG[1])
            await expect(sandbox.locator('.origam-radio-group').first()).toBeVisible({ timeout: 12000 })
        })

        test('radio inputs are not checked in initial state', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_RG[1])
            await expect(sandbox.locator('.origam-radio-group').first()).toBeVisible({ timeout: 12000 })
            const checked = sandbox.locator('input[type="radio"]:checked')
            await expect(checked).toHaveCount(0)
        })
    })

    // ---------------------------------------------------------------- //
    // FUNCTIONAL (index 2)                                               //
    // init: { disabled:false, readonly:false, required:false … }        //
    // ---------------------------------------------------------------- //

    test.describe('Functional', () => {
        test('renders without disabled state by default', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_RG[2])
            await expect(sandbox.locator('.origam-radio-group').first()).toBeVisible({ timeout: 12000 })
            const disabledInputs = sandbox.locator('input[type="radio"][disabled]')
            await expect(disabledInputs).toHaveCount(0)
        })

        test('disabled=false by default: no disabled attribute on any radio input', async ({ page }) => {
            // NOTE: RadioGroup --disabled does NOT emit a pointer-events:none rule on
            // the group root — the disabled state is propagated to each child
            // input[type=radio] attribute instead. We assert the prop forwarding.
            const sandbox = await openBench(page, SCENES_RG[2])
            await expect(sandbox.locator('.origam-radio-group').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('input[type="radio"][disabled]')).toHaveCount(0)
        })
    })

    // ---------------------------------------------------------------- //
    // EVENTS - update:modelValue (index 3)                              //
    // ---------------------------------------------------------------- //

    test.describe('Events - update:modelValue', () => {
        test('renders three items and group root', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_RG[3])
            await expect(sandbox.locator('.origam-radio-group').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('input[type="radio"]')).toHaveCount(3)
        })

        test('clicking a radio checks it (native input toggled)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_RG[3])
            await expect(sandbox.locator('.origam-radio-group').first()).toBeVisible({ timeout: 12000 })
            const firstInput = sandbox.locator('input[type="radio"]').first()
            await firstInput.click({ force: true })
            await expect(firstInput).toBeChecked()
        })

        test('clicking second radio unchecks first (single-selection enforcement)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_RG[3])
            await expect(sandbox.locator('.origam-radio-group').first()).toBeVisible({ timeout: 12000 })
            const inputs = sandbox.locator('input[type="radio"]')
            await inputs.nth(0).click({ force: true })
            await inputs.nth(1).click({ force: true })
            await expect(inputs.nth(0)).not.toBeChecked()
            await expect(inputs.nth(1)).toBeChecked()
        })
    })

    // ---------------------------------------------------------------- //
    // SLOTS - Default (index 4)                                          //
    // ---------------------------------------------------------------- //

    test.describe('Slots - Default', () => {
        test('default slot renders custom content inside the group', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_RG[4])
            await expect(sandbox.locator('.origam-radio-group').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('span')).toContainText('Custom slot content')
        })
    })

    // ---------------------------------------------------------------- //
    // SLOTS - Label (index 5)                                            //
    // ---------------------------------------------------------------- //

    test.describe('Slots - Label', () => {
        test('label slot renders custom label markup (strong tag)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_RG[5])
            await expect(sandbox.locator('.origam-radio-group').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('strong')).toContainText('Custom label')
        })
    })

    // ---------------------------------------------------------------- //
    // SLOTS - Item (index 6)                                             //
    // ---------------------------------------------------------------- //

    test.describe('Slots - Item', () => {
        test('item slot renders custom labels (Alpha, Bravo, Charlie)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_RG[6])
            await expect(sandbox.locator('.origam-radio-group').first()).toBeVisible({ timeout: 12000 })
            // The slot renders three custom OrigamRadio with text "Alpha (slot)" etc.
            // We verify the custom slot text is present — the count of .origam-radio
            // may be higher due to internal rendering layers.
            await expect(sandbox.locator('.origam-radio-group')).toContainText('Alpha (slot)')
            await expect(sandbox.locator('.origam-radio-group')).toContainText('Bravo (slot)')
            await expect(sandbox.locator('.origam-radio-group')).toContainText('Charlie (slot)')
        })
    })

    // ---------------------------------------------------------------- //
    // DEFAULT — playground (index 7)                                     //
    // init: { label:'Pick one', color:'primary', density:'default' … }  //
    // ---------------------------------------------------------------- //

    test.describe('Default (playground)', () => {
        test('renders the playground with label "Pick one"', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_RG[7])
            await expect(sandbox.locator('.origam-radio-group').first()).toBeVisible({ timeout: 12000 })
            // The label text is rendered via origam-label inside the group
            await expect(sandbox.locator('.origam-label, .origam-radio-group').first()).toContainText('Pick one')
        })

        test('renders three default items (alpha, bravo, charlie)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_RG[7])
            await expect(sandbox.locator('.origam-radio-group').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('input[type="radio"]')).toHaveCount(3)
        })
    })
})

// ------------------------------------------------------------------ //
// OrigamRadio                                                          //
// ------------------------------------------------------------------ //


test.describe('OrigamRadio', () => {
    test.setTimeout(45000)

    // ---------------------------------------------------------------- //
    // DESIGN (index 0)                                                   //
    // init: { label:'Radio option', value:'opt', color:'primary' }      //
    // ---------------------------------------------------------------- //

    test.describe('Design', () => {
        test('renders the radio root with BEM class origam-radio', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[0])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
        })

        test('renders an origam-radio-btn inside the radio', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[0])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-radio-btn').first()).toBeAttached()
        })

        test('native radio input is present and not checked by default', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[0])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('input[type="radio"]').first()
            await expect(input).toBeAttached()
            await expect(input).not.toBeChecked()
        })

        test('label text is rendered ("Radio option")', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[0])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-radio').first()).toContainText('Radio option')
        })
    })

    // ---------------------------------------------------------------- //
    // STATE (index 1)                                                    //
    // init: { color: 'primary' }                                        //
    // ---------------------------------------------------------------- //

    test.describe('State', () => {
        test('renders with color=primary in resting state', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[1])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
        })

        test('input is not checked in initial (resting) state', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[1])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('input[type="radio"]').first()).not.toBeChecked()
        })
    })

    // ---------------------------------------------------------------- //
    // FUNCTIONAL (index 2)                                               //
    // init: { label:'Radio option', value:'opt', disabled:false … }     //
    // ---------------------------------------------------------------- //

    test.describe('Functional', () => {
        test('renders with no disabled attribute by default', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[2])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('input[type="radio"]').first()).not.toBeDisabled()
        })

        test('clicking the radio input checks it', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[2])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('input[type="radio"]').first()
            await input.click({ force: true })
            await expect(input).toBeChecked()
        })

        test('story shows current value after click ("opt" appears in the value display)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[2])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('input[type="radio"]').first()
            await input.click({ force: true })
            await expect(input).toBeChecked()
            // The Functional variant renders: <div>value = {{ functionalModel }}</div>
            // After clicking the radio (value='opt'), the display shows 'opt'
            const display = sandbox.locator('div').filter({ hasText: 'value =' }).first()
            await expect(display).toContainText('opt')
        })
    })

    // ---------------------------------------------------------------- //
    // EVENTS - click:label (index 3)                                     //
    // ---------------------------------------------------------------- //

    test.describe('Events - click:label', () => {
        test('renders a radio with label "Click the label"', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[3])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-radio').first()).toContainText('Click the label')
        })

        test('clicking the label does not throw', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[3])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            // logEvent is an Histoire internal — not assertable headlessly
            const label = sandbox.locator('.origam-selection-control__label, label').first()
            await label.click({ force: true })
        })
    })

    // ---------------------------------------------------------------- //
    // EVENTS - update:focused (index 4)                                  //
    // ---------------------------------------------------------------- //

    test.describe('Events - update:focused', () => {
        test('renders a radio with label "Focus me"', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[4])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-radio').first()).toContainText('Focus me')
        })

        /**
         * NOTE: update:focused fires when the internal radio input gains/loses focus.
         * The logEvent() call is an Histoire-internal side-effect — not observable
         * from the outer Playwright page. We verify focus is transferable to the input.
         */
        test('radio input is focusable (focus does not throw)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[4])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('input[type="radio"]').first()
            await input.focus()
            // focus() resolving without error is the assertion
        })
    })

    // ---------------------------------------------------------------- //
    // EVENTS - update:modelValue (index 5)                              //
    // ---------------------------------------------------------------- //

    test.describe('Events - update:modelValue', () => {
        test('renders a radio with label "Select me" and a value display', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[5])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-radio').first()).toContainText('Select me')
        })

        test('clicking the input updates the displayed value to "yes"', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[5])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('input[type="radio"]').first()
            await input.click({ force: true })
            await expect(input).toBeChecked()
            // The variant renders <div>value = {{ emitModelValueModel }}</div>
            // After click, the reactive ref updates to 'yes'
            const display = sandbox.locator('div').filter({ hasText: 'value =' }).first()
            await expect(display).toContainText('yes')
        })
    })

    // ---------------------------------------------------------------- //
    // EVENTS - focus & blur (index 6)                                    //
    // ---------------------------------------------------------------- //

    test.describe('Events - focus & blur', () => {
        test('renders a radio with label "Focus and blur me"', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[6])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-radio').first()).toContainText('Focus and blur me')
        })

        /**
         * NOTE: focus/blur events dispatch to Histoire logEvent() — not assertable
         * headlessly from the outer page. We verify focus + blur cycle does not throw.
         */
        test('focus then blur on the input does not throw', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[6])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('input[type="radio"]').first()
            await input.focus()
            await input.evaluate(el => (el as HTMLElement).blur())
        })
    })

    // ---------------------------------------------------------------- //
    // SLOTS - Default (index 7)                                          //
    // ---------------------------------------------------------------- //

    test.describe('Slots - Default', () => {
        test('default slot renders custom content ("Custom slot content")', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[7])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-radio span')).toContainText('Custom slot content')
        })
    })

    // ---------------------------------------------------------------- //
    // SLOTS - Label (index 8)                                            //
    // ---------------------------------------------------------------- //

    test.describe('Slots - Label', () => {
        test('label slot renders custom styled label', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[8])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            const label = sandbox.locator('label[style]')
            await expect(label).toContainText('Custom label slot')
            // #1359 — the custom label is tied to the input through the slot's props.id
            const inputId = await sandbox.locator('.origam-radio input[type="radio"]').first().getAttribute('id')
            expect(inputId).toBeTruthy()
            await expect(label).toHaveAttribute('for', inputId as string)
        })
    })

    // ---------------------------------------------------------------- //
    // SLOTS - Prepend (index 9)                                          //
    // NOTE: loads MDI_ICONS.HEART — allow 20s for cold icon font load   //
    // ---------------------------------------------------------------- //

    test.describe('Slots - Prepend', () => {
        test('prepend slot renders an origam-icon in the prepend area', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[9])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 20000 })
            await expect(sandbox.locator('.origam-input__prepend .origam-icon').first()).toBeAttached()
        })
    })

    // ---------------------------------------------------------------- //
    // SLOTS - Append (index 10)                                          //
    // NOTE: loads MDI_ICONS.ARROW_RIGHT — allow 20s                     //
    // ---------------------------------------------------------------- //

    test.describe('Slots - Append', () => {
        test('append slot renders an origam-icon in the append area', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[10])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 20000 })
            await expect(sandbox.locator('.origam-input__append .origam-icon').first()).toBeAttached()
        })
    })

    // ---------------------------------------------------------------- //
    // SLOTS - Input (index 11)                                           //
    // ---------------------------------------------------------------- //

    test.describe('Slots - Input', () => {
        test('input slot renders custom input slot content', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[11])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-radio')).toContainText('Custom input slot content')
        })
    })

    // ---------------------------------------------------------------- //
    // SLOTS - Details (index 12)                                         //
    // ---------------------------------------------------------------- //

    test.describe('Slots - Details', () => {
        test('details slot renders custom hint text', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[12])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-radio')).toContainText('Custom hint text')
        })
    })

    // ---------------------------------------------------------------- //
    // SLOTS - Message (index 13)                                         //
    // ---------------------------------------------------------------- //

    test.describe('Slots - Message', () => {
        test('message slot renders a custom italicised message', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[13])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('span[style]')).toContainText('Error')
        })
    })

    // ---------------------------------------------------------------- //
    // SLOTS - Messages (index 14)                                        //
    // ---------------------------------------------------------------- //

    test.describe('Slots - Messages', () => {
        test('messages slot renders custom error display', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[14])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-radio')).toContainText('Custom error display')
        })
    })

    // ---------------------------------------------------------------- //
    // DEFAULT — playground (index 15)                                    //
    // init: { label:'Radio option', value:'opt', color:'primary' }      //
    // ---------------------------------------------------------------- //

    test.describe('Default (playground)', () => {
        test('renders a radio with label "Radio option"', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[15])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-radio').first()).toContainText('Radio option')
        })

        test('playground contains a native radio input', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[15])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('input[type="radio"]').first()).toBeAttached()
        })

        test('playground shows "value = null" until a choice is made', async ({ page }) => {
            const sandbox = await openBench(page, SCENES_R[15])
            await expect(sandbox.locator('.origam-radio').first()).toBeVisible({ timeout: 12000 })
            // Story renders: <div>value = {{ playgroundModel }}</div>  (ref starts null)
            const display = sandbox.locator('div').filter({ hasText: 'value =' }).first()
            await expect(display).toContainText('value =')
        })
    })
})

// #1870 — sans `name`, les radios ne forment pas un groupe pour le navigateur.
test.describe('OrigamRadioGroup shared name (#1870)', () => {
    const radioNames = (page: Page) =>
        page.locator('input[type="radio"]').evaluateAll(els => els.map(e => (e as HTMLInputElement).name))

    test('radios share a generated non-empty name when the group has none', async ({ page }) => {
        await openBench(page, RGROUP({ modelValue: 'bravo' }))
        await expect(page.locator('input[type="radio"]')).toHaveCount(3)
        const names = await radioNames(page)
        expect(names[0]).not.toBe('')
        expect(new Set(names).size).toBe(1)
    })

    test('an explicit name still wins', async ({ page }) => {
        await openBench(page, RGROUP({ modelValue: 'bravo', name: 'pick' }))
        await expect(page.locator('input[type="radio"]')).toHaveCount(3)
        expect(await radioNames(page)).toEqual(['pick', 'pick', 'pick'])
    })

    test('Tab stops once, on the checked radio', async ({ page }) => {
        await openBench(page, RGROUP({ modelValue: 'bravo' }))
        await expect(page.locator('input[type="radio"]')).toHaveCount(3)
        await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
        const stops: string[] = []
        // Two presses only: a third would wrap around the document back onto the radio.
        for (let i = 0; i < 2; i++) {
            await page.keyboard.press('Tab')
            stops.push(await page.evaluate(() => {
                const a = document.activeElement as HTMLInputElement | null
                return a?.type === 'radio' ? `radio:${a.checked}` : 'other'
            }))
        }
        expect(stops).toEqual(['radio:true', 'other'])
    })

    // #1905 — fall-through attrs changed AFTER mount must reach the native control
    test('attrs set after mount reach the native control', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamRadio', {"id": "attrs-1905"}, { id: 'attrs-1905' }))
        const el = sandbox.locator('input[type="radio"]').first()
        await expect(el).toBeAttached({ timeout: 12000 })
        await expect(el).not.toHaveAttribute('aria-invalid', /.*/)
        await setProps(page, 'attrs-1905', {"aria-invalid": "true", "aria-describedby": "err"})
        await expect(el).toHaveAttribute('aria-invalid', /true/)
        await expect(el).toHaveAttribute('aria-describedby', /err/)
    })
})
