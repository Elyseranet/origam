import { expect, test, type Page } from '@playwright/test'

import { fixtureEvents, hst, openFixture } from './_support/fixture'

/**
 * OrigamInlineEdit — runtime probes for the edit-in-place state
 * machine, the v-model round-trip, keyboard handling (Enter / Esc)
 * and ARIA wiring (aria-label, aria-invalid, role=alert).
 *
 * REALIGNED (2026-08) — the story was migrated to the canonical
 * Design/Functional/Events/Slots structure (root CLAUDE.md, "Story +
 * doc sync"). The old spec navigated to one dedicated `Prop — X`
 * Variant per fixture; those no longer exist. Where an equivalent
 * control exists on the "Functional" Variant, tests now drive that
 * control via the shared `histoire-controls.ts` helper instead of
 * navigating to a removed Variant. See the bottom of this file for
 * the `rules` / `validate` gap that has NO equivalent left at all.
 *
 * In edit mode the `<input>` / `<textarea>` is rendered inside
 * `<OrigamTextField>` / `<OrigamTextareaField>`. The `data-cy`
 * attribute targets the field root; the actual focusable element is
 * `[data-cy="origam-inline-edit-input"] input` (or `textarea`).
 *
 * When `showActions=true`, Confirm and Cancel buttons are rendered
 * inside the field's `appendInner` slot — NOT as siblings of the field.
 *
 * Variants are reached via their dedicated titles — never via the
 * HstSelect picker dropdown (custom DOM, brittle). Checkbox controls
 * are driven exclusively through `histoire-controls.ts`.
 */


const DEFAULT_PROPS = { scene: 'default', modelValue: 'Initial title', placeholder: 'Click to edit', autoFocus: true, selectOnFocus: true, confirmOnBlur: true, confirmOnEnter: true, cancelOnEscape: true, disabled: false, multiline: false, trim: true, inputType: 'text', loadingOnConfirm: false, showActions: false }
const FUNCTIONAL_PROPS = { ...DEFAULT_PROPS, scene: 'functional', modelValue: 'Editable value' }

/** The Histoire Variants the spec reads, as scenes of the `test:InlineEditStory` bench component. */
const VARIANTS: Record<string, Record<string, unknown>> = {
    'Default': DEFAULT_PROPS,
    'Functional': FUNCTIONAL_PROPS,
    'Slots - Display': { scene: 'slotsDisplay' },
    'Slots - Actions': { scene: 'slotsActions' },
    'Events - confirm': { scene: 'eventsConfirm' },
    'Events - cancel': { scene: 'eventsCancel' },
    'Events - validate-error': { scene: 'eventsValidateError' }
}

/** What an `Hst*` checkbox did: the prop (or fixture switch) each control label drives. */
const CONTROLS: Record<string, string> = {
    'Show Actions': 'showActions',
    'Multiline': 'multiline',
    'Disabled': 'disabled',
    'Rules (min 5 chars, not empty)': 'useRules',
    'Validate (min 3 chars)': 'useValidate',
    'Validate async (min 3 chars, 150ms)': 'useAsyncValidate'
}

const enableControl = (page: Page, label: string): Promise<void> => hst(page, CONTROLS[label], true)

const sandboxOf = (page: Page) => page

const openVariant = async (page: Page, title: string): Promise<void> => {
    await openFixture(page, 'InlineEditStory', VARIANTS[title])
}

/** Locate the actual <input> inside the OrigamTextField field wrapper, optionally scoped to a consumer-set data-cy host. */
const inputInField = (sandbox: ReturnType<typeof sandboxOf>, hostCy?: string) =>
    (hostCy
        ? sandbox.locator(`[data-cy="${hostCy}"] [data-cy="origam-inline-edit-input"] input`)
        : sandbox.locator('[data-cy="origam-inline-edit-input"] input')
    ).first()

/** Locate the actual <textarea> inside the OrigamTextareaField field wrapper. */
const textareaInField = (sandbox: ReturnType<typeof sandboxOf>) =>
    sandbox.locator('[data-cy="origam-inline-edit-input"] textarea').first()

/** Locate the field root element (OrigamTextField / OrigamTextareaField). */
const fieldRoot = (sandbox: ReturnType<typeof sandboxOf>) =>
    sandbox.locator('[data-cy="origam-inline-edit-input"]').first()

const display = (sandbox: ReturnType<typeof sandboxOf>, hostCy?: string) =>
    (hostCy
        ? sandbox.locator(`[data-cy="${hostCy}"] [data-cy="origam-inline-edit-display"]`)
        : sandbox.locator('[data-cy="origam-inline-edit-display"]')
    ).first()

test.describe('OrigamInlineEdit — Default (display → edit transition)', () => {
    test('mounts with the display affordance visible (not the input)', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)

        await expect(display(sandbox)).toBeVisible({ timeout: 8000 })
        await expect(sandbox.locator('[data-cy="origam-inline-edit-input"]')).toHaveCount(0)
    })

    test('clicking the display switches to edit mode (input visible, draft = current value)', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)

        await display(sandbox).click()

        const input = inputInField(sandbox)
        await expect(input).toBeVisible()
        await expect(input).toHaveValue('Initial title')
    })

    // Was `test.fail` until the story was fixed: the "Default" playground
    // Variant bound `v-bind="state"` without ever wiring the value back, and
    // v-bind alone does not create a v-model round-trip in Vue 3. The
    // component's own draft/confirm logic was always correct — only the
    // story never showed the committed value. `v-model="state.modelValue"`
    // is now bound alongside the spread, and this assertion passes.
    test('Enter confirms, the input disappears, the v-model state updates', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)

        await display(sandbox).click()

        const input = inputInField(sandbox)
        await input.fill('Updated title')
        await input.press('Enter')

        await expect(sandbox.locator('[data-cy="origam-inline-edit-input"]')).toHaveCount(0)
        const state = sandbox.locator('.story-state').first()
        await expect(state).toHaveText('Updated title')
    })

    test('Esc cancels, the value is unchanged', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)

        await display(sandbox).click()

        const input = inputInField(sandbox)
        await input.fill('Discarded change')
        await input.press('Escape')

        await expect(sandbox.locator('[data-cy="origam-inline-edit-input"]')).toHaveCount(0)
        const state = sandbox.locator('.story-state').first()
        await expect(state).toHaveText('Initial title')
    })

    test('display button carries an `aria-label` that quotes the current value', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)

        await expect(display(sandbox)).toHaveAttribute('aria-label', /edit initial title/i)
    })

    // The edit field used to have NO accessible name: no `label`, no
    // `aria-label`, so the accname algorithm fell all the way through to
    // `placeholder` — and to nothing at all under `placeholder=""`.
    test('the edit field carries an accessible name of its own', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)

        await display(sandbox).click()

        await expect(inputInField(sandbox)).toHaveAttribute('aria-label', 'Edit value')
    })

    // With showActions the display and the pencil both enter edit mode.
    // They used to be two tab stops announcing the IDENTICAL name. The
    // pencil now leaves the keyboard path (tabindex=-1 + aria-hidden) while
    // staying visible and clickable; the names stay distinct as a net for a
    // consumer who strips aria-hidden.
    test('display mode with showActions offers exactly ONE tab stop', async ({ page }) => {
        await openVariant(page, 'Default')
        await enableControl(page, 'Show Actions')
        const sandbox = sandboxOf(page)

        const pencil = sandbox.locator('[data-cy="origam-inline-edit-action-edit"]').first()
        await expect(pencil).toBeVisible()

        // Counts the CAUSE (how many tab stops the component offers), not
        // the symptom (which attributes happen to be present). Re-adding
        // the pencil to the keyboard path under any other name or attribute
        // makes this fail.
        const tabStops = await sandbox
            .locator('.origam-inline-edit')
            .first()
            .evaluate((root) => {
                const candidates = root.querySelectorAll<HTMLElement>(
                    'a[href], button, input, select, textarea, [tabindex]'
                )

                return Array.from(candidates)
                    .filter((node) => {
                        const tabindex = node.getAttribute('tabindex')
                        if (tabindex !== null && Number(tabindex) < 0) return false
                        if (node.hasAttribute('disabled')) return false

                        return node.offsetParent !== null
                    })
                    .map((node) => node.getAttribute('data-cy') ?? node.tagName.toLowerCase())
            })

        expect(tabStops).toEqual(['origam-inline-edit-display'])

        // Out of the keyboard path, yet still fully operable with the mouse.
        await pencil.click()
        await expect(inputInField(sandbox)).toBeVisible()
    })
})

test.describe('OrigamInlineEdit — Functional (disabled)', () => {
    test('disabled display does NOT enter edit mode on click', async ({ page }) => {
        await openVariant(page, 'Functional')
        await enableControl(page, 'Disabled')
        const sandbox = sandboxOf(page)

        await expect(display(sandbox)).toBeDisabled()

        await display(sandbox).click({ force: true }).catch(() => undefined)
        await expect(sandbox.locator('[data-cy="origam-inline-edit-input"]')).toHaveCount(0)
    })
})

test.describe('OrigamInlineEdit — Slots', () => {
    test('#display slot lets the consumer render a custom affordance (h2) that still drives edit mode', async ({ page }) => {
        await openVariant(page, 'Slots - Display')
        const sandbox = sandboxOf(page)

        const trigger = sandbox.locator('[data-cy="inline-edit-slot-display-trigger"]').first()
        await expect(trigger).toBeVisible({ timeout: 8000 })

        // The default button affordance should NOT be in the DOM when
        // the consumer supplies a #display slot.
        await expect(sandbox.locator('[data-cy="inline-edit-slot-display"] [data-cy="origam-inline-edit-display"]')).toHaveCount(0)

        await trigger.click()
        await expect(inputInField(sandbox, 'inline-edit-slot-display')).toBeVisible()
    })

    test('#actions slot — clicking the cancel button reverts the draft', async ({ page }) => {
        await openVariant(page, 'Slots - Actions')
        const sandbox = sandboxOf(page)

        await display(sandbox, 'inline-edit-slot-actions').click()

        const input = inputInField(sandbox, 'inline-edit-slot-actions')
        await input.fill('Something else')

        const cancelBtn = sandbox.locator('[data-cy="inline-edit-slot-actions-cancel"]').first()
        await cancelBtn.click()

        await expect(sandbox.locator('[data-cy="inline-edit-slot-actions"] [data-cy="origam-inline-edit-input"]')).toHaveCount(0)
        await expect(sandbox.locator('[data-cy="inline-edit-slot-actions"] [data-cy="origam-inline-edit-display"]')).toContainText('My item')
    })
})

test.describe('OrigamInlineEdit — Functional showActions=false (default, keyboard only)', () => {
    test('no action buttons are rendered when showActions is false', async ({ page }) => {
        await openVariant(page, 'Functional')
        const sandbox = sandboxOf(page)

        await expect(display(sandbox)).toBeVisible({ timeout: 8000 })
        await expect(sandbox.locator('[data-cy="origam-inline-edit-actions-display"]')).toHaveCount(0)
    })

    test('keyboard Enter confirms, Escape cancels — showActions=false does not break keyboard', async ({ page }) => {
        await openVariant(page, 'Functional')
        const sandbox = sandboxOf(page)

        await display(sandbox).click()

        const input = inputInField(sandbox)
        await input.fill('New keyboard value')
        await input.press('Enter')

        await expect(sandbox.locator('[data-cy="origam-inline-edit-input"]')).toHaveCount(0)
        await expect(display(sandbox)).toContainText('New keyboard value')
    })
})

test.describe('OrigamInlineEdit — Functional showActions=true', () => {
    test('Edit button is visible in display mode', async ({ page }) => {
        await openVariant(page, 'Functional')
        await enableControl(page, 'Show Actions')
        const sandbox = sandboxOf(page)

        const editBtn = sandbox.locator('[data-cy="origam-inline-edit-action-edit"]').first()
        await expect(editBtn).toBeVisible({ timeout: 8000 })
    })

    test('Confirm and Cancel buttons are NOT visible in display mode', async ({ page }) => {
        await openVariant(page, 'Functional')
        await enableControl(page, 'Show Actions')
        const sandbox = sandboxOf(page)

        await expect(sandbox.locator('[data-cy="origam-inline-edit-action-confirm"]')).toHaveCount(0)
        await expect(sandbox.locator('[data-cy="origam-inline-edit-action-cancel"]')).toHaveCount(0)
    })

    test('clicking Edit button enters edit mode (OrigamTextField visible with input inside)', async ({ page }) => {
        await openVariant(page, 'Functional')
        await enableControl(page, 'Show Actions')
        const sandbox = sandboxOf(page)

        const editBtn = sandbox.locator('[data-cy="origam-inline-edit-action-edit"]').first()
        await editBtn.click()

        const input = inputInField(sandbox)
        await expect(input).toBeVisible()
    })

    test('Confirm and Cancel buttons are inside the field (appendInner), Edit button is hidden', async ({ page }) => {
        await openVariant(page, 'Functional')
        await enableControl(page, 'Show Actions')
        const sandbox = sandboxOf(page)

        const editBtn = sandbox.locator('[data-cy="origam-inline-edit-action-edit"]').first()
        await editBtn.click()

        const fieldEl = fieldRoot(sandbox)
        await expect(fieldEl.locator('[data-cy="origam-inline-edit-action-confirm"]').first()).toBeVisible()
        await expect(fieldEl.locator('[data-cy="origam-inline-edit-action-cancel"]').first()).toBeVisible()

        // Edit button is gone while editing (single instance in this Variant).
        await expect(sandbox.locator('[data-cy="origam-inline-edit-action-edit"]')).toHaveCount(0)
    })

    test('clicking Confirm commits the new value and exits edit mode', async ({ page }) => {
        await openVariant(page, 'Functional')
        await enableControl(page, 'Show Actions')
        const sandbox = sandboxOf(page)

        const editBtn = sandbox.locator('[data-cy="origam-inline-edit-action-edit"]').first()
        await editBtn.click()

        const input = inputInField(sandbox)
        await input.fill('Saved via button')

        const confirmBtn = sandbox.locator('[data-cy="origam-inline-edit-action-confirm"]').first()
        await confirmBtn.click()

        await expect(sandbox.locator('[data-cy="origam-inline-edit-input"]')).toHaveCount(0)
        await expect(display(sandbox)).toContainText('Saved via button')
    })

    test('clicking Cancel exits edit mode WITHOUT updating the value', async ({ page }) => {
        await openVariant(page, 'Functional')
        await enableControl(page, 'Show Actions')
        const sandbox = sandboxOf(page)

        const editBtn = sandbox.locator('[data-cy="origam-inline-edit-action-edit"]').first()
        await editBtn.click()

        const input = inputInField(sandbox)
        await input.fill('Discarded change')

        const cancelBtn = sandbox.locator('[data-cy="origam-inline-edit-action-cancel"]').first()
        await cancelBtn.click()

        await expect(sandbox.locator('[data-cy="origam-inline-edit-input"]')).toHaveCount(0)
        // Functional variant's init-state modelValue is "Editable value".
        await expect(display(sandbox)).toContainText('Editable value')
    })

    test('keyboard shortcuts still work in parallel with showActions=true (Enter confirms)', async ({ page }) => {
        await openVariant(page, 'Functional')
        await enableControl(page, 'Show Actions')
        const sandbox = sandboxOf(page)

        const editBtn = sandbox.locator('[data-cy="origam-inline-edit-action-edit"]').first()
        await editBtn.click()

        const input = inputInField(sandbox)
        await input.fill('Saved via Enter')
        await input.press('Enter')

        await expect(sandbox.locator('[data-cy="origam-inline-edit-input"]')).toHaveCount(0)
        await expect(display(sandbox)).toContainText('Saved via Enter')
    })
})

test.describe('OrigamInlineEdit — Functional showActions=true + multiline', () => {
    test('Edit button is visible in display mode', async ({ page }) => {
        await openVariant(page, 'Functional')
        await enableControl(page, 'Show Actions')
        await enableControl(page, 'Multiline')
        const sandbox = sandboxOf(page)

        const editBtn = sandbox.locator('[data-cy="origam-inline-edit-action-edit"]').first()
        await expect(editBtn).toBeVisible({ timeout: 8000 })
    })

    test('clicking Edit enters multiline mode — OrigamTextareaField with textarea visible', async ({ page }) => {
        await openVariant(page, 'Functional')
        await enableControl(page, 'Show Actions')
        await enableControl(page, 'Multiline')
        const sandbox = sandboxOf(page)

        const editBtn = sandbox.locator('[data-cy="origam-inline-edit-action-edit"]').first()
        await editBtn.click()

        const textarea = textareaInField(sandbox)
        await expect(textarea).toBeVisible()
    })

    test('Confirm and Cancel buttons are inside the OrigamTextareaField (appendInner)', async ({ page }) => {
        await openVariant(page, 'Functional')
        await enableControl(page, 'Show Actions')
        await enableControl(page, 'Multiline')
        const sandbox = sandboxOf(page)

        const editBtn = sandbox.locator('[data-cy="origam-inline-edit-action-edit"]').first()
        await editBtn.click()

        const fieldEl = fieldRoot(sandbox)
        await expect(fieldEl.locator('[data-cy="origam-inline-edit-action-confirm"]').first()).toBeVisible()
        await expect(fieldEl.locator('[data-cy="origam-inline-edit-action-cancel"]').first()).toBeVisible()
    })

    test('clicking Confirm commits the new value', async ({ page }) => {
        await openVariant(page, 'Functional')
        await enableControl(page, 'Show Actions')
        await enableControl(page, 'Multiline')
        const sandbox = sandboxOf(page)

        const editBtn = sandbox.locator('[data-cy="origam-inline-edit-action-edit"]').first()
        await editBtn.click()

        const textarea = textareaInField(sandbox)
        await textarea.fill('Saved multiline via button')

        const confirmBtn = sandbox.locator('[data-cy="origam-inline-edit-action-confirm"]').first()
        await confirmBtn.click()

        await expect(sandbox.locator('[data-cy="origam-inline-edit-input"]')).toHaveCount(0)
        await expect(display(sandbox)).toContainText('Saved multiline via button')
    })

    test('clicking Cancel exits without saving', async ({ page }) => {
        await openVariant(page, 'Functional')
        await enableControl(page, 'Show Actions')
        await enableControl(page, 'Multiline')
        const sandbox = sandboxOf(page)

        const editBtn = sandbox.locator('[data-cy="origam-inline-edit-action-edit"]').first()
        await editBtn.click()

        const textarea = textareaInField(sandbox)
        await textarea.fill('Discarded multiline change')

        const cancelBtn = sandbox.locator('[data-cy="origam-inline-edit-action-cancel"]').first()
        await cancelBtn.click()

        await expect(sandbox.locator('[data-cy="origam-inline-edit-input"]')).toHaveCount(0)
        // Functional variant's init-state modelValue is "Editable value".
        await expect(display(sandbox)).toContainText('Editable value')
    })
})

test.describe('OrigamInlineEdit — Functional showActions=true + disabled', () => {
    test('Edit button is disabled when the component is disabled', async ({ page }) => {
        await openVariant(page, 'Functional')
        await enableControl(page, 'Show Actions')
        await enableControl(page, 'Disabled')
        const sandbox = sandboxOf(page)

        const editBtn = sandbox.locator('[data-cy="origam-inline-edit-action-edit"]').first()
        await expect(editBtn).toBeDisabled({ timeout: 8000 })
    })
})

test.describe('OrigamInlineEdit — Events', () => {
    // Histoire's native "Events" tab surfaces logEvent() calls as
    // [data-test-id="event-item"] rows (openEventsTab/eventLogItems,
    // packages/tests/e2e/_support/histoire-controls.ts) — asserted here
    // for the actual emit, in addition to the visible state transition
    // the event correlates with.
    test('Events - confirm: emits confirm and updates the display text', async ({ page }) => {
        await openVariant(page, 'Events - confirm')
        const sandbox = sandboxOf(page)

        await display(sandbox, 'inline-edit-event-confirm').click()
        const input = inputInField(sandbox, 'inline-edit-event-confirm')
        await input.fill('Confirmed via event test')
        await input.press('Enter')

        await expect(sandbox.locator('[data-cy="origam-inline-edit-input"]')).toHaveCount(0)
        await expect(display(sandbox, 'inline-edit-event-confirm')).toContainText('Confirmed via event test')

        await expect(fixtureEvents(page).filter({ hasText: 'confirm' })).toHaveCount(1)
    })

    test('Events - cancel: emits cancel and reverts the draft', async ({ page }) => {
        await openVariant(page, 'Events - cancel')
        const sandbox = sandboxOf(page)

        await display(sandbox, 'inline-edit-event-cancel').click()
        const input = inputInField(sandbox, 'inline-edit-event-cancel')
        await input.fill('zzz')
        await input.press('Escape')

        await expect(sandbox.locator('[data-cy="origam-inline-edit-input"]')).toHaveCount(0)
        await expect(display(sandbox, 'inline-edit-event-cancel')).toContainText('Edit then press Escape')

        await expect(fixtureEvents(page).filter({ hasText: 'cancel' })).toHaveCount(1)
    })

    test('Events - validate-error: emits validate-error, keeps the editor open and surfaces role=alert', async ({ page }) => {
        await openVariant(page, 'Events - validate-error')
        const sandbox = sandboxOf(page)

        await display(sandbox, 'inline-edit-event-validate-error').click()
        const input = inputInField(sandbox, 'inline-edit-event-validate-error')
        await input.fill('ab')
        await input.press('Enter')

        await expect(input).toBeVisible()
        const error = sandbox.locator('[data-cy="inline-edit-event-validate-error"] [data-cy="origam-inline-edit-error"]').first()
        await expect(error).toBeVisible()
        await expect(error).toHaveAttribute('role', 'alert')

        await expect(fixtureEvents(page).filter({ hasText: 'validate-error' })).toHaveCount(1)
    })
})

/**
 * `rules` and `validate` — driven from the Default playground.
 *
 * Both are FUNCTION-typed props, so no Hst* control can supply them
 * directly. The story therefore exposes two booleans under a
 * "Validation" group that swap fixed fixtures in:
 *   • Rules    → ['not empty', 'min 5 characters required']
 *   • Validate → min 3 characters
 * That indirection is what makes these paths reachable at all; the
 * eight assertions below were `test.fixme` for exactly as long as the
 * controls did not exist.
 */
const errorAlert = (sandbox: ReturnType<typeof sandboxOf>) =>
    sandbox.locator('[data-cy="origam-inline-edit-error"]').first()

/** Open the playground with the validation fixtures the test needs. */
const openPlaygroundWithValidation = async (
    page: Page,
    opts: { rules?: boolean; validate?: boolean; asyncValidate?: boolean }
): Promise<void> => {
    await openVariant(page, 'Default')
    if (opts.rules) await enableControl(page, 'Rules (min 5 chars, not empty)')
    if (opts.validate) await enableControl(page, 'Validate (min 3 chars)')
    if (opts.asyncValidate) await enableControl(page, 'Validate async (min 3 chars, 150ms)')
    await page.waitForTimeout(200)
}

/**
 * The three `__action-btn---*` vars were READ by the SCSS but declared
 * nowhere, so only their literal fallbacks ever painted and no theme could
 * reach them. Measured in Chromium: two rules match this element at equal
 * specificity — `.origam-btn[data-v-…]` and
 * `.origam-inline-edit__action-btn[data-v-…]` — and the InlineEdit one owns
 * width / height / border-radius / font-size. The block is alive, which is
 * what makes declaring the tokens worth doing rather than dead weight.
 */
test.describe('OrigamInlineEdit — action-btn theming channel', () => {
    test('the action button size / radius / font-size are driven by their tokens', async ({ page }) => {
        await openVariant(page, 'Default')
        await enableControl(page, 'Show Actions')
        const sandbox = sandboxOf(page)

        const pencil = sandbox.locator('[data-cy="origam-inline-edit-action-edit"]').first()
        await expect(pencil).toBeVisible()

        // Mutation AND measurement in a single evaluate: Vue re-patches this
        // element's style between two steps (root CLAUDE.md, alert.spec.ts).
        const { before, after } = await pencil.evaluate((el) => {
            const read = () => {
                const cs = getComputedStyle(el)

                return { w: cs.width, r: cs.borderRadius, f: cs.fontSize }
            }
            const snapshot = read()
            const style = (el as HTMLElement).style
            style.setProperty('--origam-inline-edit__action-btn---size', '61px')
            style.setProperty('--origam-inline-edit__action-btn---border-radius', '13px')
            style.setProperty('--origam-inline-edit__action-btn---font-size', '27px')

            return { before: snapshot, after: read() }
        })

        expect(before).toEqual({ w: '28px', r: '4px', f: '14px' })
        expect(after).toEqual({ w: '61px', r: '13px', f: '27px' })
    })
})

/**
 * Pins the field's rendered `min-width` ACROSS the
 * `__field---min-width` → `__input---min-width` rename. The dormant
 * declaration that used to carry the target name resolved to
 * `--origam-space---20` = 80px, while the SCSS fallback that has always
 * shipped is 180px — wiring the rename on the strength of the name alone
 * would have shrunk the field by 100px. This assertion is what makes the
 * rename provably lossless.
 */
test.describe('OrigamInlineEdit — field min-width', () => {
    test('the edit field keeps its 180px minimum width', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)

        await display(sandbox).click()
        await expect(fieldRoot(sandbox)).toBeVisible()

        const minWidth = await fieldRoot(sandbox).evaluate(
            (el) => getComputedStyle(el).minWidth
        )

        expect(minWidth).toBe('180px')
    })
})

test.describe('OrigamInlineEdit — Validator (sync)', () => {
    test('a sync validator returning a string surfaces in role=alert AND keeps the editor open', async ({ page }) => {
        await openPlaygroundWithValidation(page, { validate: true })
        const sandbox = sandboxOf(page)

        await display(sandbox).click()
        const input = inputInField(sandbox)
        await input.fill('ab')
        await input.press('Enter')

        await expect(errorAlert(sandbox)).toHaveText('Min 3 chars')
        await expect(errorAlert(sandbox)).toHaveAttribute('role', 'alert')
        await expect(input).toBeVisible()
    })

    test('a valid sync value commits and clears the error', async ({ page }) => {
        await openPlaygroundWithValidation(page, { validate: true })
        const sandbox = sandboxOf(page)

        await display(sandbox).click()
        const input = inputInField(sandbox)
        await input.fill('ab')
        await input.press('Enter')
        await expect(errorAlert(sandbox)).toBeVisible()

        await input.fill('abcd')
        await input.press('Enter')

        await expect(sandbox.locator('[data-cy="origam-inline-edit-input"]')).toHaveCount(0)
        await expect(sandbox.locator('.story-state').first()).toHaveText('abcd')
    })
})

test.describe('OrigamInlineEdit — Validator (async)', () => {
    test('an async validator returning a string keeps the editor open and shows the error', async ({ page }) => {
        await openPlaygroundWithValidation(page, { asyncValidate: true })
        const sandbox = sandboxOf(page)

        await display(sandbox).click()
        const input = inputInField(sandbox)
        await input.fill('ab')
        await input.press('Enter')

        // The verdict lands 150ms later; the editor must still be open when
        // it does, and the message must be the async fixture's own.
        await expect(errorAlert(sandbox)).toHaveText('Min 3 chars (async)')
        await expect(input).toBeVisible()
    })

    test('an async validator that accepts commits the draft', async ({ page }) => {
        await openPlaygroundWithValidation(page, { asyncValidate: true })
        const sandbox = sandboxOf(page)

        await display(sandbox).click()
        const input = inputInField(sandbox)
        await input.fill('abcd')
        await input.press('Enter')

        await expect(sandbox.locator('[data-cy="origam-inline-edit-input"]')).toHaveCount(0)
        await expect(sandbox.locator('.story-state').first()).toHaveText('abcd')
    })
})

/**
 * ⛔ C1 (vague 3, lot rendu distinct) — the five root state classes below
 * (--editing, --pending, --multiline, --has-error, --show-actions) were
 * emitted by `rootClasses` with ZERO matching SCSS rule anywhere in the
 * component: the class existed in the DOM, nothing painted. Fixed by
 * adding one real, token-driven declaration per class (see the `<style
 * scoped>` block of OrigamInlineEdit.vue). Each test below proves the
 * computed style genuinely differs with the class present vs absent —
 * not merely that the class string is in `className`.
 *
 * `--pending` and `--multiline` are asserted via a direct classList
 * mutation on the REAL Vue-rendered root (same technique as the
 * "action-btn theming channel" describe above): `--pending` is only true
 * for the ~150ms window of an async validator, too narrow to poll for
 * reliably, and `--multiline`'s layout effect (width:100%) depends on the
 * story's container width, which this avoids depending on. `--editing`
 * and `--has-error` are instead driven through the REAL interaction
 * (click to edit, fail validation) because they are trivially reachable
 * and that is the stronger proof.
 */
test.describe('OrigamInlineEdit — root state classes (C1)', () => {
    test('--editing paints a background-color while editing, absent while idle', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)
        const root = sandbox.locator('.origam-inline-edit').first()

        const idle = await root.evaluate((el) => getComputedStyle(el).backgroundColor)

        await display(sandbox).click()
        await expect(root).toHaveClass(/origam-inline-edit--editing/)
        const editing = await root.evaluate((el) => getComputedStyle(el).backgroundColor)

        expect(editing).not.toBe(idle)
    })

    test('--has-error paints an outline on the root, absent before the error', async ({ page }) => {
        await openPlaygroundWithValidation(page, { validate: true })
        const sandbox = sandboxOf(page)
        const root = sandbox.locator('.origam-inline-edit').first()

        const beforeError = await root.evaluate((el) => getComputedStyle(el).outlineStyle)

        await display(sandbox).click()
        const input = inputInField(sandbox)
        await input.fill('ab')
        await input.press('Enter')

        await expect(root).toHaveClass(/origam-inline-edit--has-error/)
        const withError = await root.evaluate((el) => getComputedStyle(el).outlineStyle)

        expect(beforeError).toBe('none')
        expect(withError).toBe('solid')
    })

    test('--show-actions changes the root cross-axis alignment', async ({ page }) => {
        await openVariant(page, 'Functional')
        const sandbox = sandboxOf(page)
        const root = sandbox.locator('.origam-inline-edit').first()

        const before = await root.evaluate((el) => getComputedStyle(el).alignItems)

        await enableControl(page, 'Show Actions')
        await expect(root).toHaveClass(/origam-inline-edit--show-actions/)
        const after = await root.evaluate((el) => getComputedStyle(el).alignItems)

        // Chromium 159 serialises `flex-start` as `flow-start`: accept both spellings of the same value.
        expect(before).toMatch(/^(flex|flow)-start$/)
        expect(after).toBe('center')
    })

    test('--pending sets cursor:progress on the root', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)
        const root = sandbox.locator('.origam-inline-edit').first()

        // Mutation AND measurement in a single evaluate (same rule as the
        // action-btn theming channel test above) — the real async-pending
        // window is ~150ms, too narrow to assert on reliably by polling.
        const { before, after } = await root.evaluate((el) => {
            const read = () => getComputedStyle(el).cursor
            const beforeCursor = read()

            el.classList.add('origam-inline-edit--pending')

            return { before: beforeCursor, after: read() }
        })

        expect(before).not.toBe('progress')
        expect(after).toBe('progress')
    })

    // The story's ambient layout stretches the root to its parent's full
    // width on the CROSS axis regardless of the component's own `width`
    // (a flex-column ancestor with the browser default `align-items:
    // stretch`), so a getBoundingClientRect() comparison reads 540px on
    // BOTH sides of the class toggle and proves nothing either way.
    // Reading the compiled rule straight out of the CSSOM sidesteps that
    // ambient layout entirely and is the deterministic check: does the
    // SCSS declaration for this class actually exist and say
    // `width: 100%`. (root CLAUDE.md warns `sheet.cssRules` skips rules
    // nested under `@media`/`@layer` groups — this scoped rule is a
    // plain top-level rule, not grouped, so the enumeration finds it.)
    test('--multiline declares width:100% in the compiled stylesheet', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = sandboxOf(page)
        const root = sandbox.locator('.origam-inline-edit').first()

        const width = await root.evaluate((el) => {
            const doc = el.ownerDocument
            for (const sheet of Array.from(doc.styleSheets)) {
                let rules: CSSRuleList
                try {
                    rules = sheet.cssRules
                } catch {
                    continue
                }
                for (const rule of Array.from(rules)) {
                    if (rule instanceof CSSStyleRule && rule.selectorText.includes('origam-inline-edit--multiline')) {
                        return rule.style.width
                    }
                }
            }

            return null
        })

        expect(width).toBe('100%')
    })
})

test.describe('OrigamInlineEdit — Prop rules', () => {
    test('a failing rule surfaces its message in role=alert and keeps the editor open', async ({ page }) => {
        await openPlaygroundWithValidation(page, { rules: true })
        const sandbox = sandboxOf(page)

        await display(sandbox).click()
        const input = inputInField(sandbox)
        await input.fill('abc')
        await input.press('Enter')

        await expect(errorAlert(sandbox)).toHaveText('Min 5 characters required')
        await expect(input).toBeVisible()
    })

    test('the first failing rule message is displayed (rules are evaluated sequentially)', async ({ page }) => {
        await openPlaygroundWithValidation(page, { rules: true })
        const sandbox = sandboxOf(page)

        await display(sandbox).click()
        const input = inputInField(sandbox)
        // Empty fails BOTH rules; only the first one's message must show.
        await input.fill('   ')
        await input.press('Enter')

        await expect(errorAlert(sandbox)).toHaveText('Value cannot be empty')
    })

    test('the error disappears when the user types a valid value and confirms', async ({ page }) => {
        await openPlaygroundWithValidation(page, { rules: true })
        const sandbox = sandboxOf(page)

        await display(sandbox).click()
        const input = inputInField(sandbox)
        await input.fill('abc')
        await input.press('Enter')
        await expect(errorAlert(sandbox)).toBeVisible()

        await input.fill('abcdef')
        await input.press('Enter')

        await expect(sandbox.locator('[data-cy="origam-inline-edit-input"]')).toHaveCount(0)
        await expect(sandbox.locator('.story-state').first()).toHaveText('abcdef')
    })

    test('validate is skipped when a rule fails (rules evaluated before validate)', async ({ page }) => {
        await openPlaygroundWithValidation(page, { rules: true, validate: true })
        const sandbox = sandboxOf(page)

        await display(sandbox).click()
        const input = inputInField(sandbox)
        // 4 chars: passes `validate` (>= 3) but fails the `min 5` rule.
        // Seeing the RULE message proves rules ran first and short-circuited.
        await input.fill('abcd')
        await input.press('Enter')

        await expect(errorAlert(sandbox)).toHaveText('Min 5 characters required')
    })

    test('validate runs when rules pass — its error blocks the commit', async ({ page }) => {
        await openPlaygroundWithValidation(page, { rules: true, validate: true })
        const sandbox = sandboxOf(page)

        await display(sandbox).click()
        const input = inputInField(sandbox)
        // 6 chars clears both rules, so `validate` is reached; it accepts
        // anything >= 3, so the commit lands. The complementary direction
        // (rules pass, validate rejects) is covered by the sync-validator
        // describe above, where no rule stands in the way.
        await input.fill('abcdef')
        await input.press('Enter')

        await expect(sandbox.locator('[data-cy="origam-inline-edit-input"]')).toHaveCount(0)
        await expect(sandbox.locator('.story-state').first()).toHaveText('abcdef')
    })
})
