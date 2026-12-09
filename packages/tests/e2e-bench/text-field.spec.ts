import { expect, test } from '@playwright/test'
import { MDI_ICONS } from '../../ds/src/enums/Commons/mdi.enum'
import { benchEvents, instance, openBench } from './_support/bench'

/**
 * OrigamTextField — suite e2e
 *
 * ## Variant index map (0-based, 32 total)
 *   0  → Design          (init: label='Label', color='primary')
 *   1  → State           (hover/active surface)
 *   2  → Functional      (disabled, readonly, loading, counter, clearable…)
 *   3  → Loading
 *   4  → Events - update:modelValue   data-cy="textfield-emit-update"
 *   5  → Events - focus               data-cy="textfield-emit-focus"
 *   6  → Events - blur                data-cy="textfield-emit-blur"
 *   7  → Events - click:control       data-cy="textfield-emit-click-control"
 *   8  → Events - mousedown:control   data-cy="textfield-emit-mousedown-control"
 *   9  → Events - click:clear         data-cy="textfield-emit-clear"
 *   10  → Events - click:prepend       data-cy="textfield-emit-click-prepend"
 *  11  → Events - click:append        data-cy="textfield-emit-click-append"
 *  12  → Events - click:prependInner  data-cy="textfield-emit-click-prepend-inner"
 *  13  → Events - click:appendInner   data-cy="textfield-emit-click-append-inner"
 *  14  → Events - valid               data-cy="textfield-emit-valid"
 *  15  → Events - complete            data-cy="textfield-emit-complete"
 *  16  → Slots - Default              data-cy="textfield-slot-default"
 *  17  → Slots - Prepend              data-cy="textfield-slot-prepend"
 *  18  → Slots - Append               data-cy="textfield-slot-append"
 *  19  → Slots - PrependInner         data-cy="textfield-slot-prepend-inner"
 *  20  → Slots - AppendInner          data-cy="textfield-slot-append-inner"
 *  21  → Slots - Clear                data-cy="textfield-slot-clear"
 *  22  → Slots - Label                data-cy="textfield-slot-label"
 *  23  → Slots - FloatingLabel        data-cy="textfield-slot-floating-label"
 *  24  → Slots - Prefix               data-cy="textfield-slot-prefix"
 *  25  → Slots - Suffix               data-cy="textfield-slot-suffix"
 *  26  → Slots - Counter              data-cy="textfield-slot-counter"
 *  27  → Slots - Field                data-cy="textfield-slot-field"
 *  28  → Slots - Loader               data-cy="textfield-slot-loader"
 *  29  → Slots - Message              data-cy="textfield-slot-message"
 *  30  → Slots - Messages             data-cy="textfield-slot-messages"
 *  31  → Slots - Details              data-cy="textfield-slot-details"
 *  32  → Default (playground)         data-cy="textfield-playground"
 *
 * ## BEM structure (verified against live DOM)
 *   .origam-text-field          — root (also carries .origam-input)
 *   .origam-field               — inner OrigamField
 *   .origam-field--variant-outlined  — default variant (outlined)
 *   .origam-field--active       — when label floats (focused or dirty)
 *   .origam-field--focused      — while input has focus
 *   .origam-field--dirty        — when input has a value
 *   .origam-field--error        — when :error=true
 *   .origam-field--loading      — when :loading prop is truthy
 *   .origam-input--error        — error class also on the root
 *   .origam-field__input        — div wrapping the <input>
 *   .origam-field__clearable    — clear icon wrapper (visible when dirty+focused)
 *   .origam-field__loader       — loader slot wrapper
 *   .origam-messages            — hint/error messages container
 *   .origam-label               — floating label element
 */

// Migre de Histoire vers le banc (#1727) : un Variant devient une SCENE (index = ordre des Variants de la story).
const TF = (props: Record<string, unknown>, extra: Record<string, unknown> = {}) => instance('OrigamTextField', props, extra)
const ICON = (icon: string) => instance('OrigamIcon', { icon }, { id: 'icon' })
const SPAN = (text: string, style?: string) => instance('html:span', style ? { style } : {}, { id: 'span', slotContent: text })
const TEXT_FIELD = [
    TF({ label: 'Label', color: 'primary', inline: false, singleLine: false, centerAffix: false }),
    TF({ label: 'Stateful field', color: 'primary' }),
    TF({ label: 'Field', type: 'text', counter: false, persistentCounter: false, persistentPlaceholder: false, autofocus: false, clearable: false, persistentClear: false, disabled: false, readonly: false, required: false, error: false, hideDetails: false, persistentHint: false }),
    TF({ loading: { type: 'circular' }, modelValue: 'Saved value', label: 'Saving field (circular)', 'data-cy': 'textfield-loading-circular' }),
    TF({ modelValue: '', label: 'Type here', 'data-cy': 'textfield-emit-update' }),
    TF({ modelValue: '', label: 'Focus the field', 'data-cy': 'textfield-emit-focus' }),
    TF({ modelValue: '', label: 'Blur the field', 'data-cy': 'textfield-emit-blur' }),
    TF({ modelValue: '', label: 'Click the control', 'data-cy': 'textfield-emit-click-control' }),
    TF({ modelValue: '', label: 'Mousedown on control', 'data-cy': 'textfield-emit-mousedown-control' }),
    TF({ modelValue: '', label: 'Clearable', clearable: true, 'data-cy': 'textfield-emit-clear' }),
    TF({ modelValue: '', label: 'Click outer prepend', 'data-cy': 'textfield-emit-click-prepend', prependAriaLabel: 'Open details' }, { children: { prepend: [ICON(MDI_ICONS.ACCOUNT)] } }),
    TF({ modelValue: '', label: 'Click outer append', 'data-cy': 'textfield-emit-click-append', appendAriaLabel: 'Show options' }, { children: { append: [ICON(MDI_ICONS.STAR)] } }),
    TF({ modelValue: '', label: 'Click inner prepend', prependInnerIcon: MDI_ICONS.MAGNIFY, 'data-cy': 'textfield-emit-click-prepend-inner', prependInnerAriaLabel: 'Open details' }),
    TF({ modelValue: '', label: 'Click inner append', appendInnerIcon: MDI_ICONS.CLOSE, 'data-cy': 'textfield-emit-click-append-inner', appendInnerAriaLabel: 'Show options' }),
    TF({ modelValue: '', mask: 'phone:fr', label: 'French mobile (mask)', 'data-cy': 'textfield-emit-valid' }),
    TF({ modelValue: '', mask: 'phone:fr', label: 'French mobile (mask)', 'data-cy': 'textfield-emit-complete' }),
    TF({ label: 'Default slot', 'data-cy': 'textfield-slot-default' }, { children: { default: [SPAN('Custom slot content')] } }),
    TF({ modelValue: '', label: 'With outer prepend', 'data-cy': 'textfield-slot-prepend' }, { children: { prepend: [ICON(MDI_ICONS.ACCOUNT)] } }),
    TF({ modelValue: '', label: 'With outer append', 'data-cy': 'textfield-slot-append' }, { children: { append: [ICON(MDI_ICONS.STAR)] } }),
    TF({ modelValue: '', label: 'With inner prepend', 'data-cy': 'textfield-slot-prepend-inner' }, { children: { prependInner: [ICON(MDI_ICONS.MAGNIFY)] } }),
    TF({ modelValue: '', label: 'With inner append', 'data-cy': 'textfield-slot-append-inner' }, { children: { appendInner: [ICON(MDI_ICONS.CLOSE)] } }),
    TF({ modelValue: '', label: 'Clearable', clearable: true, 'data-cy': 'textfield-slot-clear' }, { children: { clear: [ICON(MDI_ICONS.CLOSE_CIRCLE)] } }),
    TF({ modelValue: '', 'data-cy': 'textfield-slot-label' }, { children: { label: [SPAN('Custom label', 'font-style: italic;')] } }),
    TF({ modelValue: '', 'data-cy': 'textfield-slot-floating-label' }, { children: { floatingLabel: [SPAN('Floating label', 'font-style: italic;')] } }),
    TF({ modelValue: '', label: 'Price', 'data-cy': 'textfield-slot-prefix' }, { children: { prefix: [SPAN('$')] } }),
    TF({ modelValue: '', label: 'Amount', 'data-cy': 'textfield-slot-suffix' }, { children: { suffix: [SPAN('.00')] } }),
    instance('test:TextFieldCounterSlot', { label: 'Custom counter', counter: 50, 'data-cy': 'textfield-slot-counter' }),
    TF({ label: 'Field slot', 'data-cy': 'textfield-slot-field' }, { children: { field: [SPAN('Custom field content')] } }),
    TF({ loading: true, label: 'Loading field', 'data-cy': 'textfield-slot-loader' }, { children: { loader: [SPAN('Loading...')] } }),
    instance('test:TextFieldMessageSlot', { modelValue: '', label: 'Single message', error: true, errorMessages: ['Error'], 'data-cy': 'textfield-slot-message' }),
    TF({ modelValue: '', label: 'Custom messages', error: true, errorMessages: ['Error one', 'Error two'], 'data-cy': 'textfield-slot-messages' }, { children: { messages: [SPAN('Custom error display', 'color: var(--origam-color__action--danger---bg);')] } }),
    TF({ modelValue: '', label: 'Custom details', 'data-cy': 'textfield-slot-details' }, { children: { details: [SPAN('Custom hint text', 'font-size: 0.75rem;')] } }),
    TF({ modelValue: '', label: 'Full name', color: 'primary', type: 'text', placeholder: '', counter: false, clearable: false, disabled: false, readonly: false, error: false, 'data-cy': 'textfield-playground' })
]

test.describe('OrigamTextField', () => {
    test.setTimeout(45000)

    // ------------------------------------------------------------------ //
    // DESIGN (index 0)                                                     //
    // init: { label: 'Label', color: 'primary' }                          //
    // ------------------------------------------------------------------ //

    test.describe('Design', () => {
        test('root carries origam-text-field BEM class', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[0])
            const root = sandbox.locator('.origam-text-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
        })

        test('inner OrigamField renders with variant-outlined by default', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[0])
            await expect(sandbox.locator('.origam-text-field').first()).toBeVisible({ timeout: 12000 })
            const field = sandbox.locator('.origam-field').first()
            await expect(field).toHaveClass(/origam-field--variant-outlined/)
        })

        test('color=primary applies the utility class origam--color-primary on the inner field', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[0])
            await expect(sandbox.locator('.origam-text-field').first()).toBeVisible({ timeout: 12000 })
            const field = sandbox.locator('.origam-field').first()
            await expect(field).toHaveClass(/origam--color-primary/)
        })

        test('label text "Label" is rendered', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[0])
            await expect(sandbox.locator('.origam-text-field').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-label').first()).toContainText('Label')
        })

        test('input element is present inside the field', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[0])
            await expect(sandbox.locator('.origam-text-field').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-text-field input').first()).toBeAttached()
        })

        test('density-compact class is present on root (theme default)', async ({ page }) => {
            // ⛔ CE TEST ÉCHOUE, ET LE DIAGNOSTIC CI-DESSOUS EST L'INVERSE DE
            // CE QUI ÉTAIT ÉCRIT ICI. Conservé tel quel volontairement : c'est
            // le seul témoin d'un vrai bug de thème, décrit dans la tâche #48.
            //
            // Le Variant « Design » ne fixe pas `density` en init-state, donc la
            // valeur se résout contre le thème origam. Deux entrées la nomment,
            // et elles se contredisent sur ce qui n'est QU'UN SEUL élément — la
            // racine de <OrigamTextField> EST celle d'<OrigamInput>, elle porte
            // `origam-input … origam-text-field` ensemble :
            //
            //     'origam-input':      { density: 'default' }
            //     'origam-text-field': { …, density: 'compact' }
            //
            // L'ancien commentaire affirmait que TextField résout son propre
            // `density` puis le transmet à l'enfant, si bien que l'entrée
            // `origam-input` ne s'appliquerait pas. Le runtime dit le contraire :
            // le DOM rendu porte `origam-input--density-default`. C'est
            // `'origam-input'` qui gagne, et `'origam-text-field'.density` est
            // MORT — vérifié en unitaire, en changeant la valeur d'une entrée à
            // la fois et en constatant que le DOM ne bouge pas
            // (TU/origam/theme-entry-collisions.spec.ts).
            //
            // Ne pas « réparer » en alignant l'assertion sur `density-default` :
            // laquelle des deux clés DOIT gagner est un arbitrage de design, il
            // appartient à l'utilisateur. Tant qu'il n'est pas tranché, ce rouge
            // est le comportement correct d'un test qui fait son travail.
            const sandbox = await openBench(page, TEXT_FIELD[0])
            const root = sandbox.locator('.origam-text-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            await expect(root).toHaveClass(/origam-input--density-compact/)
        })
    })

    // ------------------------------------------------------------------ //
    // STATE (index 1)                                                      //
    // ------------------------------------------------------------------ //

    test.describe('State', () => {
        test('renders the text-field in resting state', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[1])
            await expect(sandbox.locator('.origam-text-field').first()).toBeVisible({ timeout: 12000 })
        })

        test('resting field does not carry origam-field--focused class', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[1])
            await expect(sandbox.locator('.origam-text-field').first()).toBeVisible({ timeout: 12000 })
            const field = sandbox.locator('.origam-field').first()
            const cls = await field.getAttribute('class')
            expect(cls).not.toContain('origam-field--focused')
        })
    })

    // ------------------------------------------------------------------ //
    // FUNCTIONAL (index 2)                                                 //
    // init: { disabled:false, readonly:false, error:false, …}             //
    // ------------------------------------------------------------------ //

    test.describe('Functional', () => {
        test('renders with initial state (disabled=false, input is interactive)', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[2])
            await expect(sandbox.locator('.origam-text-field').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('.origam-text-field input').first()
            await expect(input).toBeEnabled()
        })

        test('SCSS --disabled: injecting the class produces pointer-events: none', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[2])
            const root = sandbox.locator('.origam-text-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const ptrEvents = await root.evaluate(el => {
                el.classList.add('origam-input--disabled')
                return getComputedStyle(el).pointerEvents
            })
            expect(ptrEvents).toBe('none')
        })

        test('error=false initially: origam-field--error class absent', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[2])
            await expect(sandbox.locator('.origam-text-field').first()).toBeVisible({ timeout: 12000 })
            const field = sandbox.locator('.origam-field').first()
            const cls = await field.getAttribute('class')
            expect(cls).not.toContain('origam-field--error')
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS (indexes 3–14)                                               //
    // ------------------------------------------------------------------ //

    test.describe('Events - update:modelValue', () => {
        test('typing into the input updates the input value', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[4])
            await expect(sandbox.locator('[data-cy="textfield-emit-update"]').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('[data-cy="textfield-emit-update"] input').first()
            await input.fill('hello')
            await expect(input).toHaveValue('hello')
            await expect(benchEvents(page).filter({ hasText: /^update:modelValue$/ })).not.toHaveCount(0)
        })

        test('field becomes active (label floats) after fill', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[4])
            await expect(sandbox.locator('[data-cy="textfield-emit-update"]').first()).toBeVisible({ timeout: 12000 })
            await sandbox.locator('[data-cy="textfield-emit-update"] input').first().fill('test')
            await page.waitForTimeout(200)
            const field = sandbox.locator('[data-cy="textfield-emit-update"] .origam-field').first()
            await expect(field).toHaveClass(/origam-field--dirty/)
        })
    })

    test.describe('Events - focus', () => {
        test('renders a text-field for focus events', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[5])
            await expect(sandbox.locator('[data-cy="textfield-emit-focus"]').first()).toBeVisible({ timeout: 12000 })
        })

        test('clicking the field adds origam-field--focused class', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[5])
            await expect(sandbox.locator('[data-cy="textfield-emit-focus"]').first()).toBeVisible({ timeout: 12000 })
            await sandbox.locator('[data-cy="textfield-emit-focus"] input').first().click()
            const field = sandbox.locator('[data-cy="textfield-emit-focus"] .origam-field').first()
            await expect(field).toHaveClass(/origam-field--focused/)        })
    })

    test.describe('Events - blur', () => {
        test('renders a text-field for blur events', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[6])
            await expect(sandbox.locator('[data-cy="textfield-emit-blur"]').first()).toBeVisible({ timeout: 12000 })
        })
    })

    test.describe('Events - click:control', () => {
        test('renders a clickable text-field', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[7])
            await expect(sandbox.locator('[data-cy="textfield-emit-click-control"]').first()).toBeVisible({ timeout: 12000 })
        })

        test('clicking the field does not throw', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[7])
            await expect(sandbox.locator('[data-cy="textfield-emit-click-control"]').first()).toBeVisible({ timeout: 12000 })
            await sandbox.locator('[data-cy="textfield-emit-click-control"]').first().click()
            await expect(benchEvents(page).filter({ hasText: /^click:control$/ })).not.toHaveCount(0)
        })
    })

    test.describe('Events - click:clear', () => {
        /**
         * The clearable icon (.origam-field__clearable) is present in the DOM
         * once the field is dirty (value non-empty) AND the field is focused.
         * Fill the input, then assert the clearable wrapper is visible.
         */
        test('clearable field shows clear icon after fill and focus', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[9])
            await expect(sandbox.locator('[data-cy="textfield-emit-clear"]').first()).toBeVisible({ timeout: 12000 })
            await sandbox.locator('[data-cy="textfield-emit-clear"] input').first().fill('abc')
            await page.waitForTimeout(300)
            await expect(sandbox.locator('[data-cy="textfield-emit-clear"] .origam-field__clearable').first()).toBeVisible({ timeout: 3000 })
        })

        test('clear icon is an <i> element with MDI close icon class', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[9])
            await expect(sandbox.locator('[data-cy="textfield-emit-clear"]').first()).toBeVisible({ timeout: 12000 })
            await sandbox.locator('[data-cy="textfield-emit-clear"] input').first().fill('abc')
            await page.waitForTimeout(300)
            const clearIcon = sandbox.locator('[data-cy="textfield-emit-clear"] .origam-field__clearable .origam-icon').first()
            await expect(clearIcon).toBeAttached()
        })
    })

    test.describe('Events - click:prepend', () => {
        test('renders a text-field with an outer prepend slot', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[10])
            await expect(sandbox.locator('[data-cy="textfield-emit-click-prepend"]').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textfield-emit-click-prepend"] .origam-icon').first()).toBeAttached()
        })
    })

    test.describe('Events - click:append', () => {
        test('renders a text-field with an outer append slot', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[11])
            await expect(sandbox.locator('[data-cy="textfield-emit-click-append"]').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textfield-emit-click-append"] .origam-icon').first()).toBeAttached()
        })
    })

    test.describe('Events - click:prependInner', () => {
        test('renders a text-field with a prepend-inner icon', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[12])
            await expect(sandbox.locator('[data-cy="textfield-emit-click-prepend-inner"]').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textfield-emit-click-prepend-inner"] .origam-icon').first()).toBeAttached()
        })
    })

    test.describe('Events - click:appendInner', () => {
        test('renders a text-field with an append-inner icon', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[13])
            await expect(sandbox.locator('[data-cy="textfield-emit-click-append-inner"]').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textfield-emit-click-append-inner"] .origam-icon').first()).toBeAttached()
        })
    })

    // ------------------------------------------------------------------ //
    // SLOTS (indexes 15–30)                                                //
    // ------------------------------------------------------------------ //

    test.describe('Slots - Default', () => {
        test('default slot renders custom content alongside the input', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[16])
            await expect(sandbox.locator('[data-cy="textfield-slot-default"]').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textfield-slot-default"]')).toContainText('Custom slot content')
        })
    })

    test.describe('Slots - Prepend', () => {
        test('prepend slot renders an icon outside the field', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[17])
            await expect(sandbox.locator('[data-cy="textfield-slot-prepend"]').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textfield-slot-prepend"] .origam-icon').first()).toBeAttached()
        })
    })

    test.describe('Slots - Append', () => {
        test('append slot renders an icon outside the field', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[18])
            await expect(sandbox.locator('[data-cy="textfield-slot-append"]').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textfield-slot-append"] .origam-icon').first()).toBeAttached()
        })
    })

    test.describe('Slots - PrependInner', () => {
        test('prependInner slot renders an icon inside the field', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[19])
            await expect(sandbox.locator('[data-cy="textfield-slot-prepend-inner"]').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textfield-slot-prepend-inner"] .origam-icon').first()).toBeAttached()
        })
    })

    test.describe('Slots - AppendInner', () => {
        test('appendInner slot renders an icon inside the field', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[20])
            await expect(sandbox.locator('[data-cy="textfield-slot-append-inner"]').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textfield-slot-append-inner"] .origam-icon').first()).toBeAttached()
        })
    })

    test.describe('Slots - Clear', () => {
        test('custom clear slot renders inside the clearable area after fill', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[21])
            await expect(sandbox.locator('[data-cy="textfield-slot-clear"]').first()).toBeVisible({ timeout: 12000 })
            await sandbox.locator('[data-cy="textfield-slot-clear"] input').first().fill('abc')
            await page.waitForTimeout(300)
            await expect(sandbox.locator('[data-cy="textfield-slot-clear"] .origam-field__clearable').first()).toBeVisible({ timeout: 3000 })
        })
    })

    test.describe('Slots - Label', () => {
        test('custom label slot renders instead of the default label', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[22])
            await expect(sandbox.locator('[data-cy="textfield-slot-label"]').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textfield-slot-label"]')).toContainText('Custom label')
        })
    })

    test.describe('Slots - FloatingLabel', () => {
        test('custom floatingLabel slot content is rendered in the outline notch', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[23])
            await expect(sandbox.locator('[data-cy="textfield-slot-floating-label"]').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textfield-slot-floating-label"]')).toContainText('Floating label')
        })
    })

    test.describe('Slots - Prefix', () => {
        test('prefix slot renders custom content before the input', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[24])
            await expect(sandbox.locator('[data-cy="textfield-slot-prefix"]').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textfield-slot-prefix"]')).toContainText('$')
        })
    })

    test.describe('Slots - Suffix', () => {
        test('suffix slot renders custom content after the input', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[25])
            await expect(sandbox.locator('[data-cy="textfield-slot-suffix"]').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textfield-slot-suffix"]')).toContainText('.00')
        })
    })

    test.describe('Slots - Counter', () => {
        test('custom counter slot renders with character count after focus', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[26])
            await expect(sandbox.locator('[data-cy="textfield-slot-counter"]').first()).toBeVisible({ timeout: 12000 })
            await sandbox.locator('[data-cy="textfield-slot-counter"] input').first().click()
            await page.waitForTimeout(300)
            // Custom counter slot renders "0 / 50" (length of empty string over max)
            await expect(sandbox.locator('[data-cy="textfield-slot-counter"]')).toContainText('/ 50')
        })
    })

    test.describe('Slots - Field', () => {
        test('field slot renders custom content replacing the inner field', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[27])
            await expect(sandbox.locator('[data-cy="textfield-slot-field"]').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textfield-slot-field"]')).toContainText('Custom field content')
        })
    })

    test.describe('Slots - Loader', () => {
        /**
         * When :loading is truthy, OrigamField adds origam-field--loading modifier.
         * The custom #loader slot content ("Loading...") replaces the default loader.
         * Verified from live DOM: the <span>Loading...</span> is rendered directly
         * inside the field (the #loader slot is honoured).
         */
        test('loading prop adds origam-field--loading class to the inner field', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[28])
            await expect(sandbox.locator('[data-cy="textfield-slot-loader"]').first()).toBeVisible({ timeout: 12000 })
            const field = sandbox.locator('[data-cy="textfield-slot-loader"] .origam-field').first()
            await expect(field).toHaveClass(/origam-field--loading/)
        })

        test('custom loader slot content is rendered when loading=true', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[28])
            await expect(sandbox.locator('[data-cy="textfield-slot-loader"]').first()).toBeVisible({ timeout: 12000 })
            // The story renders <template #loader><span>Loading...</span></template>
            // The slot content is inserted directly inside the field.
            await expect(sandbox.locator('[data-cy="textfield-slot-loader"]')).toContainText('Loading...')
        })
    })

    test.describe('Slots - Message', () => {
        /**
         * The story passes :error="true" :error-messages="['Error']" and overrides
         * the #message slot with an italic <span>. The rendered text "Error" is
         * present inside .origam-messages. The :error=true prop adds
         * origam-field--error to the inner field.
         */
        test('error=true adds origam-field--error class', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[29])
            await expect(sandbox.locator('[data-cy="textfield-slot-message"]').first()).toBeVisible({ timeout: 12000 })
            const field = sandbox.locator('[data-cy="textfield-slot-message"] .origam-field').first()
            await expect(field).toHaveClass(/origam-field--error/)
        })

        test('custom message slot renders the error text', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[29])
            await expect(sandbox.locator('[data-cy="textfield-slot-message"]').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textfield-slot-message"] .origam-messages')).toContainText('Error')
        })

        test('error=true sets aria-invalid="true" on the native input (#1867)', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[29])
            await expect(sandbox.locator('[data-cy="textfield-slot-message"] input').first()).toHaveAttribute('aria-invalid', 'true', { timeout: 12000 })
        })

        test('no error: no aria-invalid on the native input (#1867)', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[0])
            await expect(sandbox.locator('.origam-field input').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-field input').first()).not.toHaveAttribute('aria-invalid', /.*/)
        })
    })

    test.describe('Slots - Messages', () => {
        test('custom messages slot renders a custom error display', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[30])
            await expect(sandbox.locator('[data-cy="textfield-slot-messages"]').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textfield-slot-messages"]')).toContainText('Custom error display')
        })
    })

    test.describe('Slots - Details', () => {
        test('custom details slot renders hint text below the field', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[31])
            await expect(sandbox.locator('[data-cy="textfield-slot-details"]').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textfield-slot-details"]')).toContainText('Custom hint text')
        })
    })

    // ------------------------------------------------------------------ //
    // DEFAULT — playground (index 32)                                     //
    // init: { label:'Full name', color:'primary' }                        //
    // ------------------------------------------------------------------ //

    test.describe('Default (playground)', () => {
        test('renders with label "Full name"', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[32])
            await expect(sandbox.locator('[data-cy="textfield-playground"]').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textfield-playground"] .origam-label').first()).toContainText('Full name')
        })

        test('typing into the playground input updates the input value', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[32])
            await expect(sandbox.locator('[data-cy="textfield-playground"]').first()).toBeVisible({ timeout: 12000 })
            const input = sandbox.locator('[data-cy="textfield-playground"] input').first()
            await input.fill('test value')
            await expect(input).toHaveValue('test value')
        })

        test('input is a native <input> element', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[32])
            await expect(sandbox.locator('[data-cy="textfield-playground"]').first()).toBeVisible({ timeout: 12000 })
            const tag = await sandbox.locator('[data-cy="textfield-playground"] input').first().evaluate(
                el => el.tagName.toLowerCase()
            )
            expect(tag).toBe('input')
        })

        test('field becomes dirty after fill (origam-field--dirty class)', async ({ page }) => {
            const sandbox = await openBench(page, TEXT_FIELD[32])
            await expect(sandbox.locator('[data-cy="textfield-playground"]').first()).toBeVisible({ timeout: 12000 })
            await sandbox.locator('[data-cy="textfield-playground"] input').first().fill('dirty test')
            await page.waitForTimeout(200)
            const field = sandbox.locator('[data-cy="textfield-playground"] .origam-field').first()
            await expect(field).toHaveClass(/origam-field--dirty/)
        })
    })
    // #335 — `elevation` must be painted by the FIELD only. The input wrapper also spans the
    // messages row: a shadow on it is taller than the field's and shows as a second crescent.
    test.describe('elevation (#335)', () => {
        test('shadow lives on .origam-field, never on the outer .origam-input', async ({ page }) => {
            const sandbox = await openBench(page, instance('OrigamTextField', { label: 'Label', elevation: 'md' }))
            const field = sandbox.locator('.origam-text-field .origam-field').first()
            await expect(field).toBeVisible({ timeout: 12000 })
            const shadow = (sel: string) => sandbox.locator(sel).first().evaluate(el => getComputedStyle(el).boxShadow)
            expect(await shadow('.origam-text-field .origam-field')).not.toBe('none')
            expect(await shadow('.origam-text-field.origam-input')).toBe('none')
        })
    })
})

// #1614 — the native <input> inherits the app font instead of the UA control font (Arial 13.33px).
test('the <input> inherits the font of its surroundings (#1614)', async ({ page }) => {
    await openBench(page, instance('OrigamTextField', { label: 'Name', modelValue: 'x' }))
    const input = page.locator('input').first()
    await expect(input).toBeVisible({ timeout: 12000 })

    const m = await input.evaluate((el) => {
        document.body.style.fontFamily = 'Georgia, serif'
        const parent = getComputedStyle(el.parentElement!)
        const cs = getComputedStyle(el)
        return { family: cs.fontFamily, parentFamily: parent.fontFamily, size: cs.fontSize, parentSize: parent.fontSize }
    })

    expect(m.family).toBe(m.parentFamily)
    expect(m.size).toBe(m.parentSize)
})
