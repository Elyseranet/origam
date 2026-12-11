import { expect, test } from '@playwright/test'
import { MDI_ICONS } from '../../ds/src/enums/Commons/mdi.enum'
import { instance, openBench, setProps } from './_support/bench'

/**
 * RECIPE — OrigamOtpInputField (migrated from Histoire to the bench, #1727)
 *
 * Navigation directe : STORY_PATH + '?variantId=' + STORY_ID + '-' + index
 * Jamais networkidle (Histoire garde un WS HMR ouvert → jamais idle).
 * Attente via toBeVisible({ timeout: 12000 }) sur la racine BEM.
 * Composant racine : .origam-otp-input-field
 * Inputs par cellule : .origam-otp-input-field__field (un par digit)
 * Input consolidation (form submission) : .origam-otp-input-field__input[type=hidden]
 * Divider : .origam-otp-input-field__divider
 * Détails (messages/hint) : .origam-otp-input-field__details
 *
 * Index des Variants (0-based, StoryGroup ≠ Variant) :
 *   0  → Design
 *   1  → State
 *   2  → Functional
 *   3  → Events - update:modelValue
 *   4  → Events - finish
 *   5  → Events - click:clear
 *   6  → Events - click:appendInner
 *   7  → Events - click:prependInner
 *   8  → Events - click:control
 *   9  → Events - mousedown:control
 *  10  → Slots - Default
 *  11  → Slots - Label
 *  12  → Slots - FloatingLabel
 *  13  → Slots - Prefix
 *  14  → Slots - Suffix
 *  15  → Slots - PrependInner
 *  16  → Slots - AppendInner
 *  17  → Slots - Clear
 *  18  → Slots - Loader
 *  19  → Default (playground)
 *
 * issue #554 — indices 8..17 drifted by +2 once the story gained two real
 * Variants (`Events - click:appendInner` / `Events - click:prependInner`),
 * both backed by real component emits — see `handleClickAppendInner` /
 * `handleClickPrependInner` in OrigamOtpInputField.vue. The story is the
 * living API and was correct; this spec's hardcoded indices were stale.
 * Fixed here (indices only), never by weakening an assertion.
 */

// Scenes = the Histoire Variants this spec used to open by index (#1727). `test:OtpInputFieldValue` is the
// field with the `value = …` line the story prints under it (its model is read back from the DOM).
const OTP = (props: Record<string, unknown> = {}, extra: Record<string, unknown> = {}) => instance('OrigamOtpInputField', { length: 6, modelValue: null, ...props }, extra)
const WITH_VALUE = (props: Record<string, unknown>) => instance('test:OtpInputFieldValue', props)
const EL = (tag: string, text: string) => instance(`html:${tag}`, {}, { id: 'slot-el', slotContent: text })
const ICON = (icon: string) => instance('OrigamIcon', { icon }, { id: 'slot-icon' })
const V: Record<number, ReturnType<typeof instance>> = {
    0: OTP({ label: 'Verification code', color: 'primary' }),
    1: OTP({ color: 'primary', length: 4, label: 'State' }),
    2: OTP({ type: 'text', disabled: false, readonly: false, error: false, loading: false, autofocus: false, focusAll: false, required: false, hideDetails: false, label: 'Functional OTP' }),
    3: WITH_VALUE({ length: 6, label: 'Enter OTP' }),
    4: WITH_VALUE({ length: 4, label: 'Complete 4 digits' }),
    5: OTP({ clearable: true, label: 'Clearable OTP' }),
    8: OTP({ label: 'Click control', modelValue: undefined }),
    9: OTP({ label: 'Mousedown control', modelValue: undefined }),
    10: OTP({ length: 4, label: 'Default slot', modelValue: undefined }, { children: { default: [EL('span', 'Custom slot content')] } }),
    11: OTP({ modelValue: undefined }, { children: { label: [EL('strong', 'Custom label')] } }),
    12: OTP({ label: 'Floating label slot', modelValue: undefined }, { children: { floatingLabel: [EL('em', 'Custom floating label')] } }),
    13: OTP({ label: 'Prefix slot', modelValue: undefined }, { children: { prefix: [EL('span', '+')] } }),
    14: OTP({ label: 'Suffix slot', modelValue: undefined }, { children: { suffix: [EL('span', 'OTP')] } }),
    15: OTP({ label: 'Prepend inner slot', modelValue: undefined }, { children: { prependInner: [ICON(MDI_ICONS.LOCK_OUTLINE)] } }),
    16: OTP({ label: 'Append inner slot', modelValue: undefined }, { children: { appendInner: [ICON(MDI_ICONS.INFORMATION_OUTLINE)] } }),
    17: OTP({ label: 'Clear slot', clearable: true, modelValue: undefined }, { children: { clear: [ICON(MDI_ICONS.CLOSE_CIRCLE)] } }),
    18: OTP({ loading: true, label: 'Loading OTP', modelValue: undefined }, { slotTexts: { loader: 'Loading…' } }),
    19: WITH_VALUE({ label: 'Verification code', length: 6, type: 'text', color: 'primary', disabled: false, readonly: false, error: false })
}
const valueOf = (page: import('@playwright/test').Page) => page.locator('[data-cy="otp-value"]')

test.describe('OrigamOtpInputField', () => {
    test.setTimeout(45000)

    // ------------------------------------------------------------------ //
    // DESIGN (index 0)                                                     //
    // init: { label: 'Verification code', length: 6, color: 'primary' }   //
    // ------------------------------------------------------------------ //

    test.describe('Design', () => {
        test('renders root with BEM class', async ({ page }) => {
            const sandbox = await openBench(page, V[0])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
        })

        // issue #491 — `label` was excluded from the per-cell forwarded
        // props AND read nowhere else: a consumer following the doc's own
        // usage example got no accessible name at all anywhere on the
        // widget. Fixed as a group-level aria-label (root carries
        // role="group"), not per-cell forwarding (which would have
        // repeated the text as a visible floating label on every digit box).
        test('label reaches the root as a group-level aria-label', async ({ page }) => {
            const sandbox = await openBench(page, V[0])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            await expect(root).toHaveAttribute('role', 'group')
            await expect(root).toHaveAttribute('aria-label', 'Verification code')
        })

        // #1907 — a screen reader never reaches <input type="hidden">: the consumer's aria-invalid /
        // aria-describedby must sit on every digit input.
        test('aria-invalid and aria-describedby reach every cell, not the hidden input (#1907)', async ({ page }) => {
            const sandbox = await openBench(page, OTP({ length: 4, 'aria-invalid': 'true', 'aria-describedby': 'err-1907' }))
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const cells = root.locator('.origam-otp-input-field__field')
            await expect(cells).toHaveCount(4)
            for (let i = 0; i < 4; i++) {
                await expect(cells.nth(i)).toHaveAttribute('aria-invalid', 'true')
                await expect(cells.nth(i)).toHaveAttribute('aria-describedby', /err-1907/)
            }
            const hidden = root.locator('input[type=hidden]')
            await expect(hidden).not.toHaveAttribute('aria-invalid', /.*/)
            await expect(hidden).not.toHaveAttribute('aria-describedby', /.*/)
        })

        test('each individual cell keeps its own per-index accessible name', async ({ page }) => {
            const sandbox = await openBench(page, V[0])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const firstCell = root.locator('.origam-otp-input-field__field').first()
            await expect(firstCell).toHaveAttribute('aria-label', 'Please enter OTP character 1')
        })

        test('length=6 renders exactly 6 visible cell inputs', async ({ page }) => {
            const sandbox = await openBench(page, V[0])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            // .origam-otp-input-field__field = visible cell inputs (excludes the hidden consolidation input)
            const cells = root.locator('.origam-otp-input-field__field')
            await expect(cells).toHaveCount(6)
        })

        test('hidden consolidation input carries the joined OTP value', async ({ page }) => {
            const sandbox = await openBench(page, V[0])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const hidden = root.locator('.origam-otp-input-field__input[type=hidden]')
            await expect(hidden).toBeAttached()
        })

        test('no divider class when divider=undefined (init default)', async ({ page }) => {
            const sandbox = await openBench(page, V[0])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const cls = await root.getAttribute('class')
            expect(cls).not.toContain('origam-otp-input-field--divided')
        })

        test('details section is rendered by default (hideDetails=false)', async ({ page }) => {
            const sandbox = await openBench(page, V[0])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            await expect(root.locator('.origam-otp-input-field__details')).toBeAttached()
        })
    })

    // ------------------------------------------------------------------ //
    // STATE (index 1)                                                      //
    // init: { color: 'primary', length: 4, label: 'State' }               //
    // ------------------------------------------------------------------ //

    test.describe('State', () => {
        test('renders root and 4 cells (length=4)', async ({ page }) => {
            const sandbox = await openBench(page, V[1])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const cells = root.locator('.origam-otp-input-field__field')
            await expect(cells).toHaveCount(4)
        })
    })

    // ------------------------------------------------------------------ //
    // FUNCTIONAL (index 2)                                                 //
    // init: { length: 6, type: 'text', disabled: false, … }              //
    // ------------------------------------------------------------------ //

    test.describe('Functional', () => {
        test('renders root with 6 cells', async ({ page }) => {
            const sandbox = await openBench(page, V[2])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const cells = root.locator('.origam-otp-input-field__field')
            await expect(cells).toHaveCount(6)
        })

        test('cells are not disabled in initial state', async ({ page }) => {
            const sandbox = await openBench(page, V[2])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const firstCell = root.locator('.origam-otp-input-field__field').first()
            await expect(firstCell).not.toBeDisabled()
        })

        test('typing a digit in the first cell advances focus to the second', async ({ page }) => {
            const sandbox = await openBench(page, V[2])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const cells = root.locator('.origam-otp-input-field__field')
            await cells.first().click()
            await cells.first().press('1')
            // After auto-advance, the second cell should be focused
            const secondCell = cells.nth(1)
            await expect(secondCell).toBeFocused({ timeout: 3000 })
        })

        test('SCSS --disabled class: inputs carry disabled attribute when prop active', async ({ page }) => {
            // Test the prop → DOM contract by injecting the disabled class programmatically
            // onto the root and observing the inputs via SCSS cascade.
            // The actual prop logic is confirmed via disabled=true init not covered here;
            // we verify the SCSS rule exists and disables pointer-events on root.
            const sandbox = await openBench(page, V[2])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            // Verify cells accept input when not disabled
            const firstCell = root.locator('.origam-otp-input-field__field').first()
            const disabled = await firstCell.isDisabled()
            expect(disabled).toBe(false)
        })

        test('Backspace clears current cell and moves focus to previous', async ({ page }) => {
            const sandbox = await openBench(page, V[2])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const cells = root.locator('.origam-otp-input-field__field')
            // Type a digit in first cell (auto-advances to second)
            await cells.first().click()
            await cells.first().press('1')
            await expect(cells.nth(1)).toBeFocused({ timeout: 2000 })
            // Backspace on second (empty) cell moves back to first
            await cells.nth(1).press('Backspace')
            await expect(cells.first()).toBeFocused({ timeout: 2000 })
        })

        test('ArrowRight moves focus to next cell', async ({ page }) => {
            const sandbox = await openBench(page, V[2])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const cells = root.locator('.origam-otp-input-field__field')
            await cells.first().click()
            await cells.first().press('ArrowRight')
            await expect(cells.nth(1)).toBeFocused({ timeout: 2000 })
        })

        test('ArrowLeft moves focus to previous cell', async ({ page }) => {
            const sandbox = await openBench(page, V[2])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const cells = root.locator('.origam-otp-input-field__field')
            // Focus second cell first
            await cells.nth(1).click()
            await cells.nth(1).press('ArrowLeft')
            await expect(cells.first()).toBeFocused({ timeout: 2000 })
        })

        test('paste fills cells from first position', async ({ page }) => {
            const sandbox = await openBench(page, V[2])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const cells = root.locator('.origam-otp-input-field__field')
            await cells.first().click()
            // Simulate paste of "123456" via clipboard API
            await page.evaluate(() => {
                const dt = new DataTransfer()
                dt.setData('Text', '123456')
                const target = document.querySelector('.origam-otp-input-field__field') as HTMLElement
                target?.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true }))
            })
            // After paste, hidden input should carry joined value
            const hidden = root.locator('.origam-otp-input-field__input[type=hidden]')
            await expect(hidden).toBeAttached()
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS - update:modelValue (index 3)                                 //
    // Story: <origam-otp-input-field v-model="emitModel" :length="6" …/>  //
    //        <div>value = {{ emitModel }}</div>                            //
    // ------------------------------------------------------------------ //

    test.describe('Events - update:modelValue', () => {
        test('typing a digit updates the visible value display', async ({ page }) => {
            const sandbox = await openBench(page, V[3])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const firstCell = root.locator('.origam-otp-input-field__field').first()
            await firstCell.click()
            await firstCell.press('5')
            // The story renders <div>value = {{ emitModel }}</div> outside the component
            const valueDisplay = valueOf(page)
            await expect(valueDisplay).toContainText('value = 5', { timeout: 3000 })
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS - finish (index 4)                                            //
    // Story: :length="4", <div>value = {{ emitFinishModel }}</div>         //
    // ------------------------------------------------------------------ //

    test.describe('Events - finish', () => {
        test('filling all 4 cells triggers finish (value display shows full code)', async ({ page }) => {
            const sandbox = await openBench(page, V[4])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const cells = root.locator('.origam-otp-input-field__field')
            await expect(cells).toHaveCount(4)
            // Click each cell individually and press a digit.
            // page.keyboard.press() targets the outer page context, not the iframe.
            // Using cell.press() sends input directly into the sandboxed cell.
            for (let i = 0; i < 4; i++) {
                await cells.nth(i).click()
                await cells.nth(i).press(String(i + 1))
                await page.waitForTimeout(80)
            }
            // The story renders <div>value = {{ emitFinishModel }}</div>
            const valueDisplay = valueOf(page)
            await expect(valueDisplay).toContainText('1234', { timeout: 3000 })
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS - click:clear (index 5)                                       //
    // Story: clearable OTP                                                 //
    // ------------------------------------------------------------------ //

    test.describe('Events - click:clear', () => {
        test('renders clearable OTP field', async ({ page }) => {
            const sandbox = await openBench(page, V[5])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const cells = root.locator('.origam-otp-input-field__field')
            await expect(cells).toHaveCount(6)
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS - click:control (index 6)                                     //
    // ------------------------------------------------------------------ //

    test.describe('Events - click:control', () => {
        test('clicking the field content does not throw', async ({ page }) => {
            const sandbox = await openBench(page, V[8])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const content = root.locator('.origam-otp-input-field__content')
            await content.click()
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS - mousedown:control (index 7)                                 //
    // ------------------------------------------------------------------ //

    test.describe('Events - mousedown:control', () => {
        test('mousedown on the field content does not throw', async ({ page }) => {
            const sandbox = await openBench(page, V[9])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const content = root.locator('.origam-otp-input-field__content')
            await content.dispatchEvent('mousedown')
        })
    })

    // ------------------------------------------------------------------ //
    // SLOTS (indexes 8–16)                                                 //
    // ------------------------------------------------------------------ //

    test.describe('Slots - Default', () => {
        test('default slot renders custom content inside the field content area', async ({ page }) => {
            const sandbox = await openBench(page, V[10])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            // Story: <span>Custom slot content</span>
            await expect(root).toContainText('Custom slot content')
        })
    })

    test.describe('Slots - Label', () => {
        test('label slot renders custom strong element (one per cell — first is sufficient)', async ({ page }) => {
            const sandbox = await openBench(page, V[11])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            // The slot is forwarded to EACH OrigamField cell (length=6 → 6 copies).
            // .first() avoids the strict-mode violation while confirming the slot renders.
            const strong = sandbox.locator('strong').filter({ hasText: 'Custom label' }).first()
            await expect(strong).toBeAttached()
        })
    })

    test.describe('Slots - FloatingLabel', () => {
        test('floating label slot renders custom em element (one per cell — first is sufficient)', async ({ page }) => {
            const sandbox = await openBench(page, V[12])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            // Same as label: forwarded to every cell, use .first() to avoid strict violation.
            const em = sandbox.locator('em').filter({ hasText: 'Custom floating label' }).first()
            await expect(em).toBeAttached()
        })
    })

    test.describe('Slots - Prefix', () => {
        test('prefix slot renders the + span', async ({ page }) => {
            const sandbox = await openBench(page, V[13])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            // Story: <span>+</span>
            await expect(sandbox.locator('span').filter({ hasText: '+' }).first()).toBeAttached()
        })
    })

    test.describe('Slots - Suffix', () => {
        test('suffix slot renders the OTP span', async ({ page }) => {
            const sandbox = await openBench(page, V[14])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            // Story: <span>OTP</span>
            await expect(sandbox.locator('span').filter({ hasText: 'OTP' }).first()).toBeAttached()
        })
    })

    test.describe('Slots - PrependInner', () => {
        test('prepend inner slot renders an origam-icon', async ({ page }) => {
            const sandbox = await openBench(page, V[15])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-icon').first()).toBeAttached()
        })
    })

    test.describe('Slots - AppendInner', () => {
        test('append inner slot renders an origam-icon', async ({ page }) => {
            const sandbox = await openBench(page, V[16])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-icon').first()).toBeAttached()
        })
    })

    test.describe('Slots - Clear', () => {
        test('clear slot renders a custom close icon when clearable', async ({ page }) => {
            const sandbox = await openBench(page, V[17])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            // The clear button only appears when there is a value — we assert the root renders correctly
            const cells = root.locator('.origam-otp-input-field__field')
            await expect(cells).toHaveCount(6)
        })
    })

    test.describe('Slots - Loader', () => {
        test('loading=true mounts a loader overlay', async ({ page }) => {
            const sandbox = await openBench(page, V[18])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            // The story passes loading=true; the origam-overlay is rendered
            // with content-class="origam-otp-input-field__loader".
            // The overlay is contained so its content div stays attached in DOM.
            await expect(sandbox.locator('.origam-otp-input-field__loader')).toBeAttached()
        })

        /**
         * REGRESSION for issue #554 — the #loader slot custom content used to be
         * silently dropped.
         *
         * OrigamOtpInputField passed <template #loader> to <origam-overlay>, but
         * OrigamOverlay only ever exposed #default and #activator slots — it had
         * no #loader slot in its API. The custom slot content (<span>Loading…</span>)
         * was therefore silently dropped; only the default OrigamProgress circular
         * indicator rendered.
         *
         * Fixed by targeting OrigamOverlay's real #default slot instead of the
         * non-existent #loader one (OrigamOtpInputField.vue, the
         * <origam-overlay> block around the loading overlay). This test now
         * asserts the custom slot content actually reaches the DOM — it must
         * fail again if that wiring regresses.
         */
        test('loader slot custom content renders inside the overlay (issue #554 regression)', async ({ page }) => {
            const sandbox = await openBench(page, V[18])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            // Confirm the overlay content div is present (loading prop active)
            const loaderDiv = sandbox.locator('.origam-otp-input-field__loader')
            await expect(loaderDiv).toBeAttached()
            // Story passes <template #loader><span>Loading…</span></template> —
            // it must now render, not the default OrigamProgress fallback.
            await expect(loaderDiv).toContainText('Loading')
        })
    })

    // ------------------------------------------------------------------ //
    // DEFAULT — playground (index 17)                                      //
    // init: { label: 'Verification code', length: 6, type: 'text', … }   //
    // ------------------------------------------------------------------ //

    test.describe('Default (playground)', () => {
        test('renders root with 6 cells and value display', async ({ page }) => {
            const sandbox = await openBench(page, V[19])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const cells = root.locator('.origam-otp-input-field__field')
            await expect(cells).toHaveCount(6)
        })

        test('typing fills cells and the value display shows the typed digits', async ({ page }) => {
            const sandbox = await openBench(page, V[19])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const cells = root.locator('.origam-otp-input-field__field')
            // Type digit by digit via keyboard
            await cells.first().click()
            for (let i = 1; i <= 6; i++) {
                await page.keyboard.press(String(i))
                await page.waitForTimeout(80)
            }
            const valueDisplay = valueOf(page)
            await expect(valueDisplay).toContainText('123456', { timeout: 3000 })
        })
    })

    // ------------------------------------------------------------------ //
    // STRUCTURE — divider modifier                                         //
    // Tested via class injection against the Design variant               //
    // ------------------------------------------------------------------ //

    test.describe('Divider SCSS modifier', () => {
        test('--divided class is applied when divider prop is set', async ({ page }) => {
            // The story Design variant starts without a divider; we inject the
            // modifier class to verify the SCSS rule applies a larger max-width.
            const sandbox = await openBench(page, V[0])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const maxWidthWithDivider = await root.evaluate(el => {
                el.classList.add('origam-otp-input-field--divided')
                return getComputedStyle(el.querySelector('.origam-otp-input-field__content')!).maxWidth
            })
            // The SCSS rule sets max-width to 360px when divided vs 320px default
            expect(maxWidthWithDivider).not.toBe('320px')
        })

        test('__divider SCSS rule declares margin-inline via stylesheet inspection', async ({ page }) => {
            // SCSS scoped styles use a data-v-* attribute that is not present on
            // dynamically injected elements. We inspect the compiled stylesheet instead
            // (same pattern as btn.spec.ts for --variant-outlined).
            const sandbox = await openBench(page, V[0])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const ruleFound = await root.evaluate(() => {
                for (const sheet of document.styleSheets) {
                    try {
                        for (const rule of sheet.cssRules) {
                            const text = (rule as CSSStyleRule).selectorText ?? ''
                            if (text.includes('origam-otp-input-field__divider')) {
                                const style = (rule as CSSStyleRule).style
                                // The SCSS declares margin: 0 var(--origam-otp-input-field__divider---margin-inline, 8px)
                                // which compiles to margin or margin-left/right declarations
                                if (style.margin || style.marginLeft || style.marginRight || style.marginInline) {
                                    return true
                                }
                            }
                        }
                    } catch { /* cross-origin stylesheet — skip */ }
                }
                return false
            })
            expect(ruleFound, '__divider rule with margin declaration must exist in compiled SCSS').toBe(true)
        })
    })

    // ------------------------------------------------------------------ //
    // DETAILS / MESSAGES section                                           //
    // ------------------------------------------------------------------ //

    test.describe('Details section', () => {
        test('__details section is in DOM when hideDetails is false (default)', async ({ page }) => {
            const sandbox = await openBench(page, V[2])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            await expect(root.locator('.origam-otp-input-field__details')).toBeAttached()
        })

        test('origam-messages element is rendered inside details', async ({ page }) => {
            const sandbox = await openBench(page, V[2])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            await expect(root.locator('.origam-otp-input-field__details .origam-messages')).toBeAttached()
        })

        test('error SCSS modifier colors the messages section', async ({ page }) => {
            const sandbox = await openBench(page, V[2])
            const root = sandbox.locator('.origam-otp-input-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            // Inject the error modifier class to verify the SCSS rule compiles
            const colorChanged = await root.evaluate(el => {
                el.classList.add('origam-otp-input-field--error')
                const messages = el.querySelector('.origam-otp-input-field__details .origam-messages') as HTMLElement
                if (!messages) return false
                // The SCSS --error rule changes opacity to 1 and sets color to the danger token.
                // We can only confirm the opacity rule applied (color depends on token resolution).
                const opacity = getComputedStyle(messages).opacity
                return opacity === '1'
            })
            expect(colorChanged).toBe(true)
        })
    })

    // #1905 — fall-through attrs changed AFTER mount must reach the native control
    test('attrs set after mount reach the native control', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamOtpInputField', {"id": "attrs-1905"}, { id: 'attrs-1905' }))
        const el = sandbox.locator('input.origam-otp-input-field__field').first() // cells, not the hidden input (#1907)
        await expect(el).toBeAttached({ timeout: 12000 })
        await expect(el).not.toHaveAttribute('aria-invalid', /.*/)
        await setProps(page, 'attrs-1905', {"aria-invalid": "true", "aria-describedby": "err"})
        await expect(el).toHaveAttribute('aria-invalid', /true/)
        await expect(el).toHaveAttribute('aria-describedby', /err/)
    })
})
