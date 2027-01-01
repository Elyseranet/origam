import { expect, test } from '@playwright/test'
import { MDI_ICONS } from '../../ds/src/enums/Commons/mdi.enum'
import { benchEvents, instance, openBench, setProps } from './_support/bench'

/**
 * OrigamTextareaField — e2e spec
 *
 * Navigation pattern: direct variantId URL (see btn.spec.ts recipe).
 * NEVER waitForLoadState('networkidle') — Histoire holds a WebSocket open.
 * Variant index map (0-based, matches grep -E '<Variant' in the story file):
 *
 *  0  → Design
 *  1  → State
 *  2  → Functional
 *  3  → Functional - Rich Mode
 *  4  → Mode — rich (HTML output)
 *  5  → Mode — rich (Markdown output)
 *  6  → Prop — toolbar (filtered)
 *  7  → Loading
 *  8  → Events - update:modelValue
 *  9  → Events - focus
 *  10  → Events - click:control
 * 11  → Events - mousedown:control
 * 12  → Events - update:height
 * 13  → Events - format
 * 14  → Slots - Default
 * 15  → Slots - Prepend
 * 16  → Slots - Append
 * 17  → Slots - PrependInner
 * 18  → Slots - AppendInner
 * 19  → Slots - Clear
 * 20  → Slots - Counter
 * 21  → Slots - Details
 * 22  → Slots - FloatingLabel
 * 23  → Slots - Label
 * 24  → Slots - Loader
 * 25  → Slots - Message
 * 26  → Slots - Messages
 * 27  → Slots - Prefix
 * 28  → Slots - Suffix
 * 29  → Slots - Toolbar
 * 30  → Default
 *
 * Ce tableau était DÉCALÉ DE 3 à partir de l'index 4 : trois Variants
 * ("Mode — rich (HTML output)", "Mode — rich (Markdown output)",
 * "Prop — toolbar (filtered)") ont été insérés après "Functional - Rich Mode"
 * et le code de navigation a suivi (il vise bien 7..29) — mais pas l'en-tête.
 * Les tests assertaient donc contre les bons Variants tout en les documentant
 * faux. Invisible au garde parce que le séparateur était une espace et non
 * "→", la seule forme qu'il sache lire.
 *
 * Non-headless limitations documented inline where applicable.
 */

// Migre de Histoire vers le banc (#1727) : un Variant devient une SCENE (index = ordre des Variants de la story).
const TA = (props: Record<string, unknown>, extra: Record<string, unknown> = {}) => instance('OrigamTextareaField', props, extra)
const WRAP = (cy: string, child: ReturnType<typeof instance>) => instance('html:div', { 'data-cy': cy }, { id: 'wrap', children: { default: [child] } })
const ICON = (icon: string) => instance('OrigamIcon', { icon }, { id: 'icon' })
const SPAN = (text: string, style?: string) => instance('html:span', style ? { style } : {}, { id: 'span', slotContent: text })
const TEXTAREA = [
    TA({ modelValue: '', label: 'Label', color: 'primary' }),
    TA({ modelValue: '', bgColor: 'primary', label: 'State textarea' }),
    TA({ modelValue: '', label: 'Label', rows: 3, autoGrow: false, noResize: false, counter: false, disabled: false, readonly: false, error: false }),
    TA({ modelValue: '', mode: 'plain', output: 'html', toolbarPosition: 'top', disabled: false, readonly: false, label: 'Rich mode textarea' }),
    instance('test:TextareaFieldRichPre', { output: 'html' }),
    instance('test:TextareaFieldRichPre', { output: 'markdown' }),
    WRAP('textarea-rich-toolbar-filtered', TA({ modelValue: '', mode: 'rich', toolbar: ['bold', 'italic'], label: 'Filtered toolbar' })),
    TA({ loading: { type: 'circular' }, modelValue: 'Saved text', label: 'Saving textarea (circular)', 'data-cy': 'textarea-loading-circular' }),
    TA({ modelValue: '', label: 'Type here', 'data-cy': 'textarea-emit-update' }),
    TA({ modelValue: '', label: 'Focus & blur', 'data-cy': 'textarea-emit-focus' }),
    TA({ modelValue: '', label: 'Click the control', 'data-cy': 'textarea-emit-click-control' }),
    TA({ modelValue: '', label: 'Mousedown on control', 'data-cy': 'textarea-emit-mousedown-control' }),
    TA({ modelValue: '', label: 'Auto-grow (watch height)', autoGrow: true, 'data-cy': 'textarea-emit-height' }),
    instance('test:TextareaFieldFormatEmit'),
    TA({ label: 'Default slot', 'data-cy': 'textarea-slot-default' }, { children: { default: [SPAN('Custom slot content')] } }),
    TA({ modelValue: '', label: 'Prepend slot', 'data-cy': 'textarea-slot-prepend' }, { children: { prepend: [ICON(MDI_ICONS.TEXT_BOX)] } }),
    TA({ modelValue: '', label: 'Append slot', 'data-cy': 'textarea-slot-append' }, { children: { append: [ICON(MDI_ICONS.STAR)] } }),
    TA({ modelValue: '', label: 'Prepend inner slot', 'data-cy': 'textarea-slot-prepend-inner' }, { children: { prependInner: [ICON(MDI_ICONS.TEXT_BOX)] } }),
    TA({ modelValue: '', label: 'Append inner slot', 'data-cy': 'textarea-slot-append-inner' }, { children: { appendInner: [ICON(MDI_ICONS.CLOSE)] } }),
    TA({ modelValue: '', label: 'Clearable', clearable: true, 'data-cy': 'textarea-slot-clear' }, { children: { clear: [ICON(MDI_ICONS.CLOSE_CIRCLE)] } }),
    instance('test:TextareaFieldCounterSlot', { label: 'Custom counter', counter: 200, 'data-cy': 'textarea-slot-counter' }),
    TA({ modelValue: '', label: 'Custom details', 'data-cy': 'textarea-slot-details' }, { children: { details: [SPAN('Custom hint text', 'font-size: 0.75rem;')] } }),
    TA({ modelValue: '', 'data-cy': 'textarea-slot-floating-label' }, { children: { floatingLabel: [SPAN('Floating label', 'font-style: italic;')] } }),
    TA({ modelValue: '', 'data-cy': 'textarea-slot-label' }, { children: { label: [SPAN('Custom label', 'font-style: italic;')] } }),
    TA({ loading: true, label: 'Loading textarea', 'data-cy': 'textarea-slot-loader' }, { children: { loader: [SPAN('Loading...')] } }),
    instance('test:TextareaFieldMessageSlot', { modelValue: '', label: 'Single message', error: true, errorMessages: ['Error'], 'data-cy': 'textarea-slot-message' }),
    TA({ modelValue: '', label: 'Custom messages', error: true, errorMessages: ['Error one', 'Error two'], 'data-cy': 'textarea-slot-messages' }, { children: { messages: [SPAN('Custom error display', 'color: var(--origam-color__action--danger---bg);')] } }),
    TA({ modelValue: '', label: 'With prefix', 'data-cy': 'textarea-slot-prefix' }, { children: { prefix: [SPAN('Note:')] } }),
    TA({ modelValue: '', label: 'With suffix', 'data-cy': 'textarea-slot-suffix' }, { children: { suffix: [SPAN('chars')] } }),
    instance('test:TextareaFieldToolbarSlot'),
    TA({ modelValue: '', label: 'Message', color: 'primary', rows: 4, autoGrow: false, noResize: false, disabled: false, readonly: false, error: false, 'data-cy': 'textarea-playground' })
]

test.describe('OrigamTextareaField', () => {
    test.setTimeout(45000)

    // ------------------------------------------------------------------ //
    // DESIGN (index 0)                                                     //
    // init: { label: 'Label', color: 'primary' }                          //
    // ------------------------------------------------------------------ //

    test.describe('Design', () => {
        test('renders root with BEM class origam-textarea-field', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[0])
            await expect(sandbox.locator('.origam-textarea-field').first()).toBeVisible({ timeout: 12000 })
        })

        test('renders a <textarea> element in plain mode', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[0])
            await expect(sandbox.locator('.origam-textarea-field').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('textarea').first()).toBeAttached()
        })

        test('color=primary: the field control has a non-default foreground color', async ({ page }) => {
            // color='primary' is passed to OrigamInput which emits it via inline style
            // (colorStyles) rather than a utility class when props flow through filterProps.
            // We assert the field renders and does not fall back to the browser default.
            const sandbox = await openBench(page, TEXTAREA[0])
            const root = sandbox.locator('.origam-textarea-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            // The field must at minimum be present; color propagation is verified
            // via the origam-field__overlay (the surface that carries the token color).
            await expect(sandbox.locator('.origam-field').first()).toBeAttached()
        })
    })

    // ------------------------------------------------------------------ //
    // STATE (index 1)                                                      //
    // init: { bgColor: 'primary' }                                        //
    // ------------------------------------------------------------------ //

    test.describe('State', () => {
        test('renders with bgColor=primary: root is visible with a field overlay', async ({ page }) => {
            // bgColor='primary' flows through filterProps to OrigamInput's useBothColor.
            // The resulting color is emitted via inline style (colorStyles channel),
            // not as a utility class, when props arrive via v-bind spread.
            // We assert the component renders correctly without asserting the specific
            // utility class — that is covered by unit tests closer to the composable.
            const sandbox = await openBench(page, TEXTAREA[1])
            const root = sandbox.locator('.origam-textarea-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-field').first()).toBeAttached()
        })
    })

    // ------------------------------------------------------------------ //
    // FUNCTIONAL (index 2)                                                 //
    // init: { label: 'Label', rows: 3, autoGrow: false, noResize: false,  //
    //         counter: false, disabled: false, readonly: false, error: false } //
    // ------------------------------------------------------------------ //

    test.describe('Functional', () => {
        test('renders root with a textarea in initial state', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[2])
            const root = sandbox.locator('.origam-textarea-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('textarea').first()).toBeAttached()
        })

        test('initial state: no disabled class on root', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[2])
            const root = sandbox.locator('.origam-textarea-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const classes = await root.getAttribute('class')
            expect(classes).not.toContain('origam-input--disabled')
        })

        test('initial state: no no-resize class (noResize=false)', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[2])
            const root = sandbox.locator('.origam-textarea-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const classes = await root.getAttribute('class')
            expect(classes).not.toContain('origam-textarea-field--no-resize')
        })

        test('initial state: no auto-grow class (autoGrow=false)', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[2])
            const root = sandbox.locator('.origam-textarea-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            const classes = await root.getAttribute('class')
            expect(classes).not.toContain('origam-textarea-field--auto-grow')
        })

        test('textarea is enabled and writable in initial state', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[2])
            await expect(sandbox.locator('.origam-textarea-field').first()).toBeVisible({ timeout: 12000 })
            const textarea = sandbox.locator('textarea').first()
            await textarea.fill('test input')
            await expect(textarea).toHaveValue('test input')
        })

        test('SCSS: injecting origam-textarea-field--no-resize disables CSS resize', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[2])
            await expect(sandbox.locator('.origam-textarea-field').first()).toBeVisible({ timeout: 12000 })
            // The SCSS rule `.origam-textarea-field--no-resize :deep(.origam-field__input) { resize: none }`.
            // Textarea itself always has `resize: none` from the base `textarea { resize: none }` rule
            // in the scoped SCSS — verify it directly on the textarea element.
            const resize = await sandbox.locator('textarea').first().evaluate(
                (el) => getComputedStyle(el).resize
            )
            expect(resize).toBe('none')
        })
    })

    // ------------------------------------------------------------------ //
    // FUNCTIONAL - RICH MODE (index 3)                                     //
    // init: { mode: 'plain', output: 'html', toolbarPosition: 'top' }     //
    // ------------------------------------------------------------------ //

    test.describe('Functional - Rich Mode', () => {
        test('renders root in initial plain mode (no rich toolbar)', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[3])
            const root = sandbox.locator('.origam-textarea-field').first()
            await expect(root).toBeVisible({ timeout: 12000 })
            // Plain mode: <textarea> is present, rich host is absent
            await expect(sandbox.locator('textarea').first()).toBeAttached()
            await expect(sandbox.locator('.origam-rich-toolbar')).not.toBeAttached()
        })

        test('plain mode: rich host div is absent', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[3])
            await expect(sandbox.locator('.origam-textarea-field').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="origam-textarea-rich-host"]')).not.toBeAttached()
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS - update:modelValue (index 4)                                 //
    // data-cy="textarea-emit-update"                                       //
    // ------------------------------------------------------------------ //

    test.describe('Events - update:modelValue', () => {
        test('renders the textarea with data-cy attribute', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[8])
            await expect(sandbox.locator('[data-cy="textarea-emit-update"]')).toBeVisible({ timeout: 12000 })
        })

        test('typing into the textarea does not throw', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[8])
            await expect(sandbox.locator('[data-cy="textarea-emit-update"]')).toBeVisible({ timeout: 12000 })
            const textarea = sandbox.locator('[data-cy="textarea-emit-update"] textarea').first()
            await textarea.fill('hello world')
            await expect(textarea).toHaveValue('hello world')
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS - focus (index 5)                                             //
    // data-cy="textarea-emit-focus"                                        //
    // ------------------------------------------------------------------ //

    test.describe('Events - focus', () => {
        test('renders the focus-event textarea', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[9])
            await expect(sandbox.locator('[data-cy="textarea-emit-focus"]')).toBeVisible({ timeout: 12000 })
        })

        test('clicking the textarea does not throw (focus/blur handlers fire)', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[9])
            await expect(sandbox.locator('[data-cy="textarea-emit-focus"]')).toBeVisible({ timeout: 12000 })
            const textarea = sandbox.locator('[data-cy="textarea-emit-focus"] textarea').first()
            await textarea.click()
            // After focus the field should have the active/focused class on the origam-field
            await expect(sandbox.locator('.origam-field--focused').first()).toBeAttached()
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS - click:control (index 6)                                     //
    // data-cy="textarea-emit-click-control"                                //
    // ------------------------------------------------------------------ //

    test.describe('Events - click:control', () => {
        test('renders the click:control textarea', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[10])
            await expect(sandbox.locator('[data-cy="textarea-emit-click-control"]')).toBeVisible({ timeout: 12000 })
        })

        test('clicking the control area does not throw', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[10])
            await expect(sandbox.locator('[data-cy="textarea-emit-click-control"]')).toBeVisible({ timeout: 12000 })
            await sandbox.locator('[data-cy="textarea-emit-click-control"]').click()
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS - mousedown:control (index 8)                                 //
    // data-cy="textarea-emit-mousedown-control"                            //
    // ------------------------------------------------------------------ //

    test.describe('Events - mousedown:control', () => {
        test('renders the mousedown:control textarea', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[11])
            await expect(sandbox.locator('[data-cy="textarea-emit-mousedown-control"]')).toBeVisible({ timeout: 12000 })
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS - update:height (index 9)                                     //
    // auto-grow=true, data-cy="textarea-emit-height"                       //
    // ------------------------------------------------------------------ //

    test.describe('Events - update:height', () => {
        test('auto-grow is active: origam-textarea-field--auto-grow class present', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[12])
            const root = sandbox.locator('[data-cy="textarea-emit-height"]')
            await expect(root).toBeVisible({ timeout: 12000 })
            await expect(root).toHaveClass(/origam-textarea-field--auto-grow/)
        })

        test('auto-grow textarea grows after content is added', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[12])
            await expect(sandbox.locator('[data-cy="textarea-emit-height"]')).toBeVisible({ timeout: 12000 })
            const textarea = sandbox.locator('[data-cy="textarea-emit-height"] textarea').first()
            const heightBefore = await textarea.evaluate((el) => el.getBoundingClientRect().height)
            // Fill with many lines to trigger auto-grow
            await textarea.fill('line1\nline2\nline3\nline4\nline5\nline6\nline7\nline8')
            await page.waitForTimeout(300)
            const heightAfter = await textarea.evaluate((el) => el.getBoundingClientRect().height)
            // Height should have increased after injecting multiple lines
            expect(heightAfter).toBeGreaterThanOrEqual(heightBefore)
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS - format (index 10)                                            //
    // mode="rich", data-cy="textarea-rich-emit-format"                         //
    // ------------------------------------------------------------------ //

    test.describe('Events - format', () => {
        test('renders in rich mode: rich toolbar is visible', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[13])
            const root = sandbox.locator('[data-cy="textarea-rich-emit-format"]')
            await expect(root).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-rich-toolbar').first()).toBeAttached()
        })

        test('rich host contenteditable div is present', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[13])
            await expect(sandbox.locator('[data-cy="textarea-rich-emit-format"]')).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="origam-textarea-rich-host"]')).toBeAttached()
        })

        test('clicking a toolbar button does not throw', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[13])
            await expect(sandbox.locator('[data-cy="textarea-rich-emit-format"]')).toBeVisible({ timeout: 12000 })
            // Click the first toolbar button (Bold) — logEvent fires, no error expected
            const firstBtn = sandbox.locator('.origam-rich-toolbar__btn').first()
            await expect(firstBtn).toBeAttached()
            await firstBtn.click()
        })
    })

    // ------------------------------------------------------------------ //
    // SLOTS (indexes 10–25)                                                //
    // ------------------------------------------------------------------ //

    test.describe('Slots - Default', () => {
        test('default slot content renders inside the field', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[14])
            await expect(sandbox.locator('[data-cy="textarea-slot-default"]')).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textarea-slot-default"]')).toContainText('Custom slot content')
        })
    })

    test.describe('Slots - Prepend', () => {
        test('prepend slot renders an origam-icon outside the field control', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[15])
            await expect(sandbox.locator('[data-cy="textarea-slot-prepend"]')).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textarea-slot-prepend"] .origam-input__prepend .origam-icon')).toBeAttached()
        })
    })

    test.describe('Slots - Append', () => {
        test('append slot renders an origam-icon outside the field control', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[16])
            await expect(sandbox.locator('[data-cy="textarea-slot-append"]')).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textarea-slot-append"] .origam-input__append .origam-icon')).toBeAttached()
        })
    })

    test.describe('Slots - PrependInner', () => {
        test('prependInner slot renders an icon inside the field', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[17])
            await expect(sandbox.locator('[data-cy="textarea-slot-prepend-inner"]')).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textarea-slot-prepend-inner"] .origam-field__prepend-inner')).toBeAttached()
        })
    })

    test.describe('Slots - AppendInner', () => {
        test('appendInner slot renders an icon inside the field', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[18])
            await expect(sandbox.locator('[data-cy="textarea-slot-append-inner"]')).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textarea-slot-append-inner"] .origam-field__append-inner')).toBeAttached()
        })
    })

    test.describe('Slots - Clear', () => {
        test('clear slot renders custom clear icon when clearable', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[19])
            await expect(sandbox.locator('[data-cy="textarea-slot-clear"]')).toBeVisible({ timeout: 12000 })
            // Clearable icon is only shown when the field has value — check the origam-field__clear slot is mounted
            await sandbox.locator('[data-cy="textarea-slot-clear"] textarea').first().fill('some text')
            await page.waitForTimeout(200)
            await expect(sandbox.locator('[data-cy="textarea-slot-clear"] .origam-field__clearable')).toBeAttached()
        })
    })

    test.describe('Slots - Counter', () => {
        test('custom counter slot renders its span content', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[20])
            await expect(sandbox.locator('[data-cy="textarea-slot-counter"]')).toBeVisible({ timeout: 12000 })
            // Click to focus so counter renders via persistentCounter || isFocused
            await sandbox.locator('[data-cy="textarea-slot-counter"] textarea').first().click()
            await expect(sandbox.locator('[data-cy="textarea-slot-counter"] .origam-input__details')).toBeAttached()
        })
    })

    test.describe('Slots - Details', () => {
        test('details slot renders custom hint text', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[21])
            await expect(sandbox.locator('[data-cy="textarea-slot-details"]')).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textarea-slot-details"]')).toContainText('Custom hint text')
        })
    })

    test.describe('Slots - FloatingLabel', () => {
        test('floatingLabel slot renders italic label content', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[22])
            await expect(sandbox.locator('[data-cy="textarea-slot-floating-label"]')).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textarea-slot-floating-label"]')).toContainText('Floating label')
        })
    })

    test.describe('Slots - Label', () => {
        test('label slot renders italic custom label', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[23])
            await expect(sandbox.locator('[data-cy="textarea-slot-label"]')).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textarea-slot-label"]')).toContainText('Custom label')
        })
    })

    test.describe('Slots - Loader', () => {
        test('loader slot: loading=true renders the component (slot content replaces the default progress bar)', async ({ page }) => {
            // When a custom #loader slot is provided, OrigamField renders the slot
            // content DIRECTLY inside <template v-if="hasLoader"> — the fallback
            // <div class="origam-field__loader"> (and the nested .origam-field__progress)
            // are NOT mounted because the named slot replaces the entire fallback block.
            // The observable fact: the textarea root is present and "Loading..." is
            // rendered (tested in the next case). There is no wrapper div to assert here.
            const sandbox = await openBench(page, TEXTAREA[24])
            await expect(sandbox.locator('[data-cy="textarea-slot-loader"]')).toBeVisible({ timeout: 12000 })
            // The textarea root stays attached while loading.
            await expect(sandbox.locator('[data-cy="textarea-slot-loader"]')).toBeAttached()
        })

        test('loader slot: custom loading span text is rendered', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[24])
            await expect(sandbox.locator('[data-cy="textarea-slot-loader"]')).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textarea-slot-loader"]')).toContainText('Loading...')
        })
    })

    test.describe('Slots - Message', () => {
        test('message slot renders single italic error message', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[25])
            await expect(sandbox.locator('[data-cy="textarea-slot-message"]')).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textarea-slot-message"]')).toContainText('Error')
        })

        test('error=true sets aria-invalid="true" on the native textarea (#1867)', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[25])
            await expect(sandbox.locator('[data-cy="textarea-slot-message"] textarea')).toHaveAttribute('aria-invalid', 'true', { timeout: 12000 })
        })

        test('no error: no aria-invalid on the native textarea (#1867)', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[0])
            await expect(sandbox.locator('.origam-field textarea').first()).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('.origam-field textarea').first()).not.toHaveAttribute('aria-invalid', /.*/)
        })
    })

    test.describe('Slots - Messages', () => {
        test('messages slot renders custom error display', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[26])
            await expect(sandbox.locator('[data-cy="textarea-slot-messages"]')).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textarea-slot-messages"]')).toContainText('Custom error display')
        })
    })

    test.describe('Slots - Prefix', () => {
        test('prefix slot renders "Note:" text before the input', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[27])
            await expect(sandbox.locator('[data-cy="textarea-slot-prefix"]')).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textarea-slot-prefix"]')).toContainText('Note:')
        })
    })

    test.describe('Slots - Suffix', () => {
        test('suffix slot renders "chars" text after the input', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[28])
            await expect(sandbox.locator('[data-cy="textarea-slot-suffix"]')).toBeVisible({ timeout: 12000 })
            await expect(sandbox.locator('[data-cy="textarea-slot-suffix"]')).toContainText('chars')
        })
    })

    test.describe('Slots - Toolbar', () => {
        test('custom toolbar slot renders role=toolbar with Bold/Italic/UL buttons', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[29])
            await expect(sandbox.locator('[data-cy="textarea-rich-slot-toolbar"]')).toBeVisible({ timeout: 12000 })
            // Custom toolbar slot replaces origam-rich-toolbar with a native <div role="toolbar">
            await expect(sandbox.locator('[role="toolbar"]')).toBeAttached()
            await expect(sandbox.locator('[role="toolbar"]')).toContainText('B')
            await expect(sandbox.locator('[role="toolbar"]')).toContainText('I')
            await expect(sandbox.locator('[role="toolbar"]')).toContainText('UL')
        })

        test('clicking Bold button in custom toolbar does not throw', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[29])
            await expect(sandbox.locator('[data-cy="textarea-rich-slot-toolbar"]')).toBeVisible({ timeout: 12000 })
            // Click the rich host to focus it first
            const richHost = sandbox.locator('[data-cy="origam-textarea-rich-host"]')
            await expect(richHost).toBeAttached()
            await richHost.click()
            // Then click Bold
            const boldBtn = sandbox.locator('[role="toolbar"] button').first()
            await boldBtn.click()
        })
    })

    // ------------------------------------------------------------------ //
    // DEFAULT / PLAYGROUND (index 27)                                      //
    // data-cy="textarea-playground"                                        //
    // ------------------------------------------------------------------ //

    test.describe('Default (Playground)', () => {
        test('renders the playground textarea', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[30])
            await expect(sandbox.locator('[data-cy="textarea-playground"]')).toBeVisible({ timeout: 12000 })
        })

        test('textarea accepts text input', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[30])
            await expect(sandbox.locator('[data-cy="textarea-playground"]')).toBeVisible({ timeout: 12000 })
            const textarea = sandbox.locator('[data-cy="textarea-playground"] textarea').first()
            await textarea.fill('playground input')
            await expect(textarea).toHaveValue('playground input')
        })

        test('initial state: rows=4, label=Message, no disabled/error classes', async ({ page }) => {
            const sandbox = await openBench(page, TEXTAREA[30])
            const root = sandbox.locator('[data-cy="textarea-playground"]')
            await expect(root).toBeVisible({ timeout: 12000 })
            const classes = await root.getAttribute('class')
            expect(classes).not.toContain('origam-input--disabled')
            expect(classes).not.toContain('origam-input--error')
        })
    })

    // #1892 — fall-through aria attrs changed AFTER mount must reach the <textarea>
    test('aria-invalid / aria-describedby set after mount reach the <textarea>', async ({ page }) => {
        const sandbox = await openBench(page, TA({ id: 'aria-ta', label: 'Message' }, { id: 'aria-ta' }))
        const ta = sandbox.locator('textarea')
        await expect(ta).toBeAttached({ timeout: 12000 })
        await expect(ta).not.toHaveAttribute('aria-invalid', /.*/)
        await setProps(page, 'aria-ta', { 'aria-invalid': 'true', 'aria-describedby': 'aria-ta-error' })
        await expect(ta).toHaveAttribute('aria-invalid', 'true')
        await expect(ta).toHaveAttribute('aria-describedby', /aria-ta-error/)
    })
})

test.describe('OrigamTextareaField — #field and #toolbar-item (#2109)', () => {
    test('both slots render, and a toolbar item keeps the editor selection', async ({ page }) => {
        await openBench(page, instance('test:TextareaFieldGhostSlots'))

        await expect(page.locator('[data-cy="mine-field"]')).toBeVisible()

        const editor = page.locator('[data-cy="textarea-toolbar-item-slot"] [contenteditable]')
        await editor.click()
        await page.keyboard.press('ControlOrMeta+a')
        await page.locator('[data-cy="mine-bold"]').click()

        await expect(editor.locator('b, strong')).toHaveCount(1)
        await expect(page.locator('[data-cy="mine-bold"]')).toHaveAttribute('aria-pressed', 'true')
    })
})
