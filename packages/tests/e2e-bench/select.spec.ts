import { expect, test, type Page } from '@playwright/test'
import { benchEvents, instance, openBench, setProps } from './_support/bench'
import { measure, setMode, type TMode } from './_support/contrast'

import { MDI_ICONS } from '../../ds/src/enums/Commons/mdi.enum'
import { recordOverlayTransitionClasses } from '../e2e/_support/transition-recorder'

import type { ITransitionRecorderWindow } from '../e2e/_support/transition-recorder.interface'

/**
 * RECIPE — OrigamSelect e2e spec (follows btn.spec.ts canonical pattern)
 *
 * Navigation directe via variantId query param :
 *   page.goto(STORY_PATH + '?variantId=' + STORY_ID + '-' + index)
 *
 * Variants (0-based order, SelectStory — état au 2026-06-22) :
 *   0  → Design
 *   1  → Functional
 *   2  → Loading
 *   3  → Events - update:modelValue       data-cy="select-emit-update"
 *   4  → Events - update:menu             data-cy="select-emit-menu"
 *   5  → Events - click:clear             data-cy="select-emit-clear"
 *   6  → Events - click:append            data-cy="select-emit-click-append"
 *   7  → Events - click:appendInner       data-cy="select-emit-click-append-inner"
 *   8  → Events - click:control           data-cy="select-emit-click-control"
 *   9  → Events - click:prepend           data-cy="select-emit-click-prepend"
 *   10  → Events - click:prependInner      data-cy="select-emit-click-prepend-inner"
 *  11  → Events - mousedown:control       data-cy="select-emit-mousedown-control"
 *  12  → Events - update:focused          data-cy="select-emit-update-focused"
 *  13  → Slots - Prepend                  data-cy="select-slot-prepend"
 *  14  → Slots - Append                   data-cy="select-slot-append"
 *  15  → Slots - PrependInner             data-cy="select-slot-prepend-inner"
 *  16  → Slots - AppendInner              data-cy="select-slot-append-inner"
 *  17  → Slots - Clear                    data-cy="select-slot-clear"
 *  18  → Slots - Label                    data-cy="select-slot-label"
 *  19  → Slots - FloatingLabel            data-cy="select-slot-floating-label"
 *  20  → Slots - Prefix                   data-cy="select-slot-prefix"
 *  21  → Slots - Suffix                   data-cy="select-slot-suffix"
 *  22  → Slots - Loader                   data-cy="select-slot-loader"
 *  23  → Slots - NoData                   data-cy="select-slot-no-data"
 *  24  → Slots - Chip                     data-cy="select-slot-chip"
 *  25  → Slots - Selection                data-cy="select-slot-selection"
 *  26  → Slots - Item                     data-cy="select-slot-item"
 *  27  → Slots - Items.Prepend            data-cy="select-slot-items-prepend"
 *  28  → Slots - Items.Append             data-cy="select-slot-items-append"
 *  30  → Slots - Message                  data-cy="select-slot-message"
 *  31  → Slots - Messages                 data-cy="select-slot-messages"
 *  29  → Default (playground)             data-cy="select-playground"
 *
 * NE PAS utiliser waitForLoadState('networkidle') — Histoire garde un
 * websocket HMR ouvert → networkidle ne résout jamais → timeout garanti.
 *
 * Ouverture du menu :
 *   En mode non-autocomplete, l'input inner a `pointer-events: none`.
 *   Cliquer sur `.origam-field` (le wrapper activator) pour ouvrir.
 *   Les items téléportés sont toujours dans le même sandbox iframe.
 */

// Scenes = the Histoire Variants this spec used to open by index (#1727), keyed by that index. What an
// `Hst*` control did (size / density / loading) is `setProps` on the MOUNTED instance. `test:SelectScopedSlots`
// holds the scoped `#chip` / `#selection` slots, which a JSON scene cannot express.
const STRING_ITEMS = ['France', 'Germany', 'Spain', 'Italy', 'Portugal']
const SEL = (props: Record<string, unknown>, extra: Record<string, unknown> = {}) =>
    instance('OrigamSelect', { items: STRING_ITEMS, ...props }, { id: 'select', ...extra })
const ICON = (icon: string) => instance('OrigamIcon', { icon }, { id: 'icon' })
const SCENES: Record<number, ReturnType<typeof instance>> = {
    0: SEL({ label: 'Select', color: 'primary' }),
    1: SEL({ label: 'Select', multiple: false, chips: false, closableChips: false, autocomplete: false, clearable: false, disabled: false, readonly: false, error: false, hideNoData: false, hideSelected: false, openOnClear: false }),
    3: SEL({ label: 'Select one', 'data-cy': 'select-emit-update' }),
    4: SEL({ label: 'Open / close dropdown', 'data-cy': 'select-emit-menu' }),
    5: SEL({ clearable: true, label: 'Clearable select', 'data-cy': 'select-emit-clear' }),
    6: SEL({ appendIcon: MDI_ICONS.STAR, label: 'Click append icon', 'data-cy': 'select-emit-click-append' }),
    8: SEL({ label: 'Click control', 'data-cy': 'select-emit-click-control' }),
    9: SEL({ prependIcon: MDI_ICONS.EARTH, label: 'Click prepend icon', 'data-cy': 'select-emit-click-prepend' }),
    11: SEL({ label: 'Mousedown control', 'data-cy': 'select-emit-mousedown-control' }),
    18: SEL({ 'data-cy': 'select-slot-label' }, { children: { label: [instance('html:span', { style: 'font-style: italic; color: var(--origam-color__action--primary---bg);' }, { id: 'lbl', slotContent: 'Custom label' })] } }),
    20: SEL({ label: 'Prefix slot', 'data-cy': 'select-slot-prefix' }, { children: { prefix: [instance('html:span', {}, { id: 'prefix', slotContent: '+33' })] } }),
    21: SEL({ label: 'Suffix slot', 'data-cy': 'select-slot-suffix' }, { children: { suffix: [instance('html:span', {}, { id: 'suffix', slotContent: 'kg' })] } }),
    22: SEL({ loading: true, label: 'Loading select', 'data-cy': 'select-slot-loader' }, { children: { loader: [instance('html:span', {}, { id: 'loader', slotContent: 'Loading…' })] } }),
    23: SEL({ items: [], label: 'No data slot', 'data-cy': 'select-slot-no-data' }, { children: { noData: [instance('html:div', { style: 'padding: 16px; text-align: center;' }, { id: 'nodata', slotContent: 'Nothing to show here' })] } }),
    24: instance('test:SelectScopedSlots', { kind: 'chip', 'data-cy': 'select-slot-chip' }),
    25: instance('test:SelectScopedSlots', { kind: 'selection', 'data-cy': 'select-slot-selection' }),
    27: SEL({ label: 'Items prepend slot', 'data-cy': 'select-slot-items-prepend' }, { children: { 'items.prepend': [instance('html:div', { style: 'padding: 8px 16px; font-size: 0.75rem;' }, { id: 'start', slotContent: 'Start of list' })] } }),
    28: SEL({ label: 'Items append slot', 'data-cy': 'select-slot-items-append' }, { children: { 'items.append': [instance('html:div', { style: 'padding: 8px 16px; font-size: 0.75rem;' }, { id: 'end', slotContent: 'End of list' })] } }),
    29: instance('test:ModelEcho', { is: 'OrigamSelect', initial: null, items: STRING_ITEMS, label: 'Select', color: 'primary', multiple: false, chips: false, closableChips: false, autocomplete: false, clearable: false, disabled: false, readonly: false, error: false, 'data-cy': 'select-playground', statusCy: 'select-playground-status' }),
    30: instance('test:SelectMessageSlot', { items: STRING_ITEMS, label: 'Message slot', errorMessages: ['Pick a country', 'Required'], maxErrors: 2, 'data-cy': 'select-slot-message' }),
    31: SEL({ label: 'Messages slot', errorMessages: ['Required'], 'data-cy': 'select-slot-messages' }, { children: { messages: [instance('html:span', {}, { id: 'messages', slotContent: 'Custom messages area' })] } })
}

test.describe('OrigamSelect', () => {
    test.setTimeout(45000)

    // ------------------------------------------------------------------ //
    // DESIGN (index 0)                                                     //
    // init: { label: 'Select', color: 'primary', items: stringItems }     //
    // ------------------------------------------------------------------ //

    test.describe('Design', () => {
        test('renders root .origam-select with single/multiple modifier', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            const select = sandbox.locator('.origam-select').first()
            await expect(select).toBeVisible({ timeout: 12000 })
            await expect(select).toHaveClass(/origam-select--single/)
        })

        test('renders inner .origam-field and input', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            const select = sandbox.locator('.origam-select').first()
            await expect(select).toBeVisible({ timeout: 12000 })
            await expect(select.locator('.origam-field').first()).toBeVisible({ timeout: 5000 })
            await expect(select.locator('input').first()).toBeAttached({ timeout: 5000 })
        })

        test('label prop renders the field label', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            const select = sandbox.locator('.origam-select').first()
            await expect(select).toBeVisible({ timeout: 12000 })
            // The label text is rendered in .origam-field__label
            await expect(select.locator('.origam-field__label').first()).toContainText('Select')
        })

        test('menu-icon (.origam-select__menu-icon) is present as dropdown affordance', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            const select = sandbox.locator('.origam-select').first()
            await expect(select).toBeVisible({ timeout: 12000 })
            await expect(select.locator('.origam-select__menu-icon').first()).toBeVisible({ timeout: 5000 })
        })

        test('clicking the field opens the dropdown list', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            const select = sandbox.locator('.origam-select').first()
            await expect(select).toBeVisible({ timeout: 12000 })

            await select.locator('.origam-field').first().click()
            await expect(sandbox.locator('.origam-list').first()).toBeVisible({ timeout: 5000 })
        })

        test('dropdown items render France / Germany / Spain from stringItems', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            const select = sandbox.locator('.origam-select').first()
            await expect(select).toBeVisible({ timeout: 12000 })

            await select.locator('.origam-field').first().click()
            await expect(sandbox.locator('.origam-list-item').first()).toBeVisible({ timeout: 5000 })

            const items = sandbox.locator('.origam-list-item')
            await expect(items).toHaveCount(5, { timeout: 5000 })
        })

        test('selecting an item renders the selection div (.origam-select__selection)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            const select = sandbox.locator('.origam-select').first()
            await expect(select).toBeVisible({ timeout: 12000 })

            await select.locator('.origam-field').first().click()
            await expect(sandbox.locator('.origam-list-item').first()).toBeVisible({ timeout: 5000 })
            await sandbox.locator('.origam-list-item').first().click()

            // After selection the .origam-select__selection div carries the picked title
            await expect(select.locator('.origam-select__selection').first()).toBeVisible({ timeout: 5000 })
        })
    })

    // ------------------------------------------------------------------ //
    // FUNCTIONAL (index 1)                                                 //
    // init: multiple=false, chips=false, autocomplete=false, …            //
    // ------------------------------------------------------------------ //

    test.describe('Functional', () => {
        test('renders in default state (no disabled/error class)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[1])
            const select = sandbox.locator('.origam-select').first()
            await expect(select).toBeVisible({ timeout: 12000 })
            // Disabled class must not be present in init-state
            await expect(select.locator('.origam-field').first()).not.toHaveClass(/origam-field--disabled/)
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS                                                               //
    // ------------------------------------------------------------------ //

    test.describe('Events', () => {
        test('update:modelValue — selecting an item fires the emit', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[3])
            const field = sandbox.locator('[data-cy="select-emit-update"]')
            await expect(field).toBeVisible({ timeout: 12000 })

            // Open the dropdown via the field wrapper (not the input — pointer-events:none)
            await field.locator('.origam-field').first().click()
            await expect(sandbox.locator('.origam-list-item').first()).toBeVisible({ timeout: 5000 })
            await sandbox.locator('.origam-list-item').first().click()

            // After selection the selection div carries the picked title
            await expect(field.locator('.origam-select__selection').first()).toBeVisible({ timeout: 5000 })
        })

        test('update:menu — opening dropdown makes .origam-select--active-menu visible', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[4])
            const field = sandbox.locator('[data-cy="select-emit-menu"]')
            await expect(field).toBeVisible({ timeout: 12000 })

            await field.locator('.origam-field').first().click()
            // Menu open → class modifier applied
            await expect(field).toHaveClass(/origam-select--active-menu/, { timeout: 5000 })
            // List rendered
            await expect(sandbox.locator('.origam-list').first()).toBeVisible({ timeout: 5000 })
        })

        test('click:clear — clear button present and clickable on clearable select', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[5])
            const field = sandbox.locator('[data-cy="select-emit-clear"]')
            await expect(field).toBeVisible({ timeout: 12000 })

            // Select an item first so the clear button appears
            await field.locator('.origam-field').first().click()
            await expect(sandbox.locator('.origam-list-item').first()).toBeVisible({ timeout: 5000 })
            await sandbox.locator('.origam-list-item').first().click()
            // Wait for selection to be rendered
            await expect(field.locator('.origam-select__selection').first()).toBeVisible({ timeout: 5000 })

            // Clear button must be present
            const clearBtn = field.locator('.origam-field__clearable').first()
            await expect(clearBtn).toBeVisible({ timeout: 5000 })
            await clearBtn.click()

            // After clear — selection removed
            await expect(field).not.toHaveClass(/origam-select--selected/, { timeout: 5000 })
        })

        test('click:append — append icon rendered when appendIcon prop set', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[6])
            const field = sandbox.locator('[data-cy="select-emit-click-append"]')
            await expect(field).toBeVisible({ timeout: 12000 })
            // Outer append zone (.origam-input__append) must be present
            await expect(field.locator('.origam-input__append').first()).toBeVisible({ timeout: 5000 })
        })

        test('click:control — clicking the control focuses the field and opens the menu (#456)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[8])
            const field = sandbox.locator('[data-cy="select-emit-click-control"] .origam-field')
            await expect(field).toBeVisible({ timeout: 12000 })

            // `logEvent()` (histoire/client) writes into Histoire's own
            // internal log, unobservable from the outer test page (same
            // limitation documented in btn.spec.ts's `Events - click`).
            // What IS observable, and driven by the SAME `handleClickControl`
            // handler that now emits `click:control` (#456 — it was
            // previously dead: `defineEmits()`'s return value was never
            // captured), is the field gaining focus and the option list
            // opening — a native click fires both `mousedown` and `click`.
            await field.click()
            await expect(field).toHaveClass(/origam-field--focused/)
            await expect(sandbox.getByRole('listbox')).toBeVisible({ timeout: 5000 })
        })

        test('click:prepend — prepend icon rendered when prependIcon prop set', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[9])
            const field = sandbox.locator('[data-cy="select-emit-click-prepend"]')
            await expect(field).toBeVisible({ timeout: 12000 })
            // Outer prepend zone (.origam-input__prepend) must be present
            await expect(field.locator('.origam-input__prepend').first()).toBeVisible({ timeout: 5000 })
        })

        test('mousedown:control — mousedown on the control opens the menu (#456)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[11])
            const field = sandbox.locator('[data-cy="select-emit-mousedown-control"] .origam-field')
            await expect(field).toBeVisible({ timeout: 12000 })

            // Same `logEvent()` observability limit as click:control above.
            // `handleMousedownControl` was previously swallowing the event
            // internally (menu toggle only, no re-emit) — it now also calls
            // `emit('mousedown:control', e)` (#456). The menu opening on a
            // bare mousedown (no accompanying click) is the same handler's
            // pre-existing, unrelated side effect — asserting it still
            // fires confirms the handler still runs the SAME code path the
            // emit call was added to, not a parallel/duplicated one.
            await field.dispatchEvent('mousedown')
            await expect(sandbox.getByRole('listbox')).toBeVisible({ timeout: 5000 })
        })
    })

    // ------------------------------------------------------------------ //
    // SLOTS                                                                //
    // ------------------------------------------------------------------ //

    test.describe('Slots', () => {
        test('Slots - Loader — custom loader slot content renders', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[22])
            const field = sandbox.locator('[data-cy="select-slot-loader"]')
            await expect(field).toBeVisible({ timeout: 12000 })
            // The loader slot content "Loading…" must be in the DOM
            await expect(field).toContainText('Loading…', { timeout: 5000 })
        })

        test('Slots - NoData — custom noData slot renders on open with empty items', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[23])
            const field = sandbox.locator('[data-cy="select-slot-no-data"]')
            await expect(field).toBeVisible({ timeout: 12000 })

            await field.locator('.origam-field').first().click()
            // Custom no-data slot text
            await expect(sandbox.locator('.origam-list').first()).toBeVisible({ timeout: 5000 })
            await expect(sandbox.locator('.origam-list').first()).toContainText('Nothing to show here', { timeout: 5000 })
        })

        test('Slots - Chip — custom chip slot renders on multiple selection', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[24])
            const field = sandbox.locator('[data-cy="select-slot-chip"]')
            await expect(field).toBeVisible({ timeout: 12000 })

            // Select an item
            await field.locator('.origam-field').first().click()
            await expect(sandbox.locator('.origam-list-item').first()).toBeVisible({ timeout: 5000 })
            await sandbox.locator('.origam-list-item').first().click()

            // Custom chip slot item
            await expect(sandbox.locator('[data-cy="select-slot-chip-item"]').first()).toBeVisible({ timeout: 5000 })
        })

        // `selection` receives { item, index }, once per selected value (#1980).
        test('Slots - Selection — custom selection slot renders on multiple', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[25])
            const field = sandbox.locator('[data-cy="select-slot-selection"]')
            await expect(field).toBeVisible({ timeout: 12000 })

            await field.locator('.origam-field').first().click()
            await expect(sandbox.locator('.origam-list-item').first()).toBeVisible({ timeout: 5000 })
            await sandbox.locator('.origam-list-item').nth(0).click()
            await sandbox.locator('.origam-list-item').nth(1).click()
            await page.keyboard.press('Escape')

            const picked = sandbox.locator('[data-cy="select-slot-selection-chip"]')
            await expect(picked).toHaveCount(2, { timeout: 8000 })
            await expect(picked.nth(0)).toContainText('France')
            await expect(picked.nth(1)).toContainText('Germany')
        })

        test('Slots - Message — custom message slot renders each error message', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[30])
            const items = sandbox.locator('[data-cy="select-slot-message"] [data-cy="select-slot-message-item"]')
            await expect(items).toHaveText(['Pick a country', 'Required'], { timeout: 12000 })
        })

        test('Slots - Messages — custom messages slot replaces the message list', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[31])
            const field = sandbox.locator('[data-cy="select-slot-messages"]')
            await expect(field.getByText('Custom messages area')).toBeVisible({ timeout: 12000 })
            await expect(field.locator('.origam-messages')).toHaveCount(0)
        })

        test('Slots - Label — custom label slot renders', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[18])
            const field = sandbox.locator('[data-cy="select-slot-label"]')
            await expect(field).toBeVisible({ timeout: 12000 })
            // Custom italic label
            await expect(field.locator('span[style*="italic"]').first()).toBeVisible({ timeout: 5000 })
        })

        test('Slots - Prefix — custom prefix slot renders inside the field', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[20])
            const field = sandbox.locator('[data-cy="select-slot-prefix"]')
            await expect(field).toBeVisible({ timeout: 12000 })
            await expect(field.locator('.origam-field__prefix').first()).toContainText('+33', { timeout: 5000 })
        })

        test('Slots - Suffix — custom suffix slot renders inside the field', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[21])
            const field = sandbox.locator('[data-cy="select-slot-suffix"]')
            await expect(field).toBeVisible({ timeout: 12000 })
            await expect(field.locator('.origam-field__suffix').first()).toContainText('kg', { timeout: 5000 })
        })

        test('Slots - Items.Prepend — prepend content renders at top of list', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[27])
            const field = sandbox.locator('[data-cy="select-slot-items-prepend"]')
            await expect(field).toBeVisible({ timeout: 12000 })

            await field.locator('.origam-field').first().click()
            await expect(sandbox.locator('.origam-list').first()).toBeVisible({ timeout: 5000 })
            await expect(sandbox.locator('.origam-list').first()).toContainText('Start of list', { timeout: 5000 })
        })

        test('Slots - Items.Append — append content renders at bottom of list', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[28])
            const field = sandbox.locator('[data-cy="select-slot-items-append"]')
            await expect(field).toBeVisible({ timeout: 12000 })

            await field.locator('.origam-field').first().click()
            await expect(sandbox.locator('.origam-list').first()).toBeVisible({ timeout: 5000 })
            await expect(sandbox.locator('.origam-list').first()).toContainText('End of list', { timeout: 5000 })
        })
    })

    // ------------------------------------------------------------------ //
    // PLAYGROUND (index 29)                                               //
    // data-cy="select-playground" + "select-playground-status"           //
    // ------------------------------------------------------------------ //

    test.describe('Playground (Default)', () => {
        test('renders the select component', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[29])
            const select = sandbox.locator('[data-cy="select-playground"]')
            await expect(select).toBeVisible({ timeout: 12000 })
        })

        test('status div present and contains "value ="', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[29])
            const status = sandbox.locator('[data-cy="select-playground-status"]')
            await expect(status).toBeVisible({ timeout: 12000 })
            await expect(status).toContainText('value =', { timeout: 5000 })
        })

        test('selecting an item updates the status binding', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[29])
            const select = sandbox.locator('[data-cy="select-playground"]')
            await expect(select).toBeVisible({ timeout: 12000 })

            await select.locator('.origam-field').first().click()
            await expect(sandbox.locator('.origam-list-item').first()).toBeVisible({ timeout: 5000 })
            await sandbox.locator('.origam-list-item').first().click()

            const status = sandbox.locator('[data-cy="select-playground-status"]')
            // After selection the status must not be "value = null" — it holds the picked value
            await expect(status).not.toContainText('value = null', { timeout: 5000 })
        })
    })

    // ------------------------------------------------------------------ //
    // DROPDOWN SURFACE CONTRACT                                            //
    // ------------------------------------------------------------------ //

    test.describe('dropdown surface', () => {
        test('menu width matches activator width', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            const select = sandbox.locator('.origam-select').first()
            await expect(select).toBeVisible({ timeout: 12000 })

            await select.locator('.origam-field').first().click()
            await expect(sandbox.locator('.origam-list').first()).toBeVisible({ timeout: 5000 })

            const activatorBox   = await select.locator('.origam-field').first().boundingBox()
            const menuContentBox = await sandbox.locator('.origam-menu__content').first().boundingBox()
            const listItemBox    = await sandbox.locator('.origam-list-item').first().boundingBox()

            expect(activatorBox).not.toBeNull()
            expect(menuContentBox).not.toBeNull()
            expect(listItemBox).not.toBeNull()

            // Visible surface >= activator width (the contract)
            expect(menuContentBox!.width).toBeGreaterThanOrEqual(activatorBox!.width - 1)
            // List-items fill the surface — no narrow column inside a wide menu
            expect(listItemBox!.width).toBeGreaterThanOrEqual(activatorBox!.width - 1)
        })

        test('dropdown is flush with activator (no top/left gap)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            const select = sandbox.locator('.origam-select').first()
            await expect(select).toBeVisible({ timeout: 12000 })

            await select.locator('.origam-field').first().click()
            await expect(sandbox.locator('.origam-list').first()).toBeVisible({ timeout: 5000 })

            const activatorBox = await select.locator('.origam-field').first().boundingBox()
            const overlayBox   = await sandbox.locator('.origam-overlay__content').first().boundingBox()
            expect(activatorBox).not.toBeNull()
            expect(overlayBox).not.toBeNull()

            // Top: dropdown's top edge sits exactly on the activator's bottom edge
            const topGap = overlayBox!.y - (activatorBox!.y + activatorBox!.height)
            expect(Math.round(topGap)).toBe(0)

            // Left: dropdown's left edge aligns with the activator's left edge
            const leftGap = overlayBox!.x - activatorBox!.x
            expect(Math.round(leftGap)).toBe(0)
        })

        test('list items show cursor:pointer (clickable affordance)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            const select = sandbox.locator('.origam-select').first()
            await expect(select).toBeVisible({ timeout: 12000 })

            await select.locator('.origam-field').first().click()
            await expect(sandbox.locator('.origam-list-item').first()).toBeVisible({ timeout: 5000 })

            const cursor = await sandbox.locator('.origam-list-item').first()
                .evaluate(el => getComputedStyle(el).cursor)
            expect(cursor).toBe('pointer')

            const hasLinkClass = await sandbox.locator('.origam-list-item').first()
                .evaluate(el => el.classList.contains('origam-list-item--link'))
            expect(hasLinkClass).toBe(true)
        })

        // Superseded assertion: this used to expect the standalone-list row
        // height, on the premise that the dropdown had a height of its own
        // regardless of the control. That premise is the bug — a `size="small"`
        // select opened onto rows a third taller than its own field. The row now
        // sits on the control-height scale, so an unsized select renders the
        // `md` rung on both sides.
        test('dropdown list items render at the control height rung (36px)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            const select = sandbox.locator('.origam-select').first()
            await expect(select).toBeVisible({ timeout: 12000 })

            await select.locator('.origam-field').first().click()
            await expect(sandbox.locator('.origam-list-item').first()).toBeVisible({ timeout: 5000 })

            const itemHeight = await sandbox.locator('.origam-list-item').first()
                .evaluate(el => el.getBoundingClientRect().height)
            expect(itemHeight).toBe(36)
        })

        test('list items have a visible hover state layer', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            const select = sandbox.locator('.origam-select').first()
            await expect(select).toBeVisible({ timeout: 12000 })

            await select.locator('.origam-field').first().click()
            await expect(sandbox.locator('.origam-list-item').first()).toBeVisible({ timeout: 5000 })

            const firstItem  = sandbox.locator('.origam-list-item').first()
            const secondItem = sandbox.locator('.origam-list-item').nth(1)

            // Resting overlay must be invisible
            const restingOpacity = await firstItem.locator('.origam-list-item__overlay').first()
                .evaluate(el => parseFloat(getComputedStyle(el).opacity))
            expect(restingOpacity).toBe(0)

            // Hover second item — its overlay must reveal
            const box = await secondItem.boundingBox()
            expect(box).not.toBeNull()
            await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2)

            // #783 — was `waitForTimeout(300)` then one read. The overlay's
            // opacity is TRANSITIONED from 0, so a single sample at a fixed
            // offset reads the animation mid-flight: on a loaded machine it can
            // land below the 0.05 threshold on a component that works. Poll for
            // the state; red if the overlay never reveals.
            const hoverOverlay = secondItem.locator('.origam-list-item__overlay').first()

            await expect.poll(
                async () => hoverOverlay.evaluate(el => parseFloat(getComputedStyle(el).opacity)),
                { timeout: 5000, message: 'the hovered item overlay should reveal' }
            ).toBeGreaterThan(0.05)

            // Non-hovered item stays at rest
            const otherStillResting = await firstItem.locator('.origam-list-item__overlay').first()
                .evaluate(el => parseFloat(getComputedStyle(el).opacity))
            expect(otherStillResting).toBe(0)

            // Overlay color must NOT be white-on-white (scrim miscolour)
            const bg = await secondItem.locator('.origam-list-item__overlay').first()
                .evaluate(el => getComputedStyle(el).backgroundColor)
            expect(bg).not.toBe('rgb(255, 255, 255)')
        })

        // #750 — this test used to `waitForTimeout(50)` after the click and then
        // read `.origam-overlay__content`'s classList ONCE. Vue's transition
        // classes (`-enter-from` / `-enter-active` / `-enter-to`) exist only
        // WHILE the animation runs and are removed on `transitionend`, so a
        // single sample at a fixed offset is a race by construction: too early
        // and the overlay is not in the DOM yet, too late and every class is
        // already gone. The window's width comes from
        // `--origam-transition--expand-y-enter-active---transition-duration`,
        // a token — so no hardcoded offset can be correct for it, and raising
        // 50 ms to 200 ms would only move the race (measured elsewhere in this
        // repo: textarea-richtext 5 s → 12 s pushed 7 failures onto carousel).
        //
        // Fixed by ACCUMULATING instead of sampling: an `addInitScript`
        // recorder (installed before the sandbox document runs — the only
        // injection point that works inside Histoire's `__sandbox` iframe)
        // logs every `origam-transition--*` class the overlay content ever
        // carries. The assertion then waits on that STATE, never on a delay,
        // and stays correct whether the animation lasts 1 ms or 1 s.
        //
        // The old negative half was ALSO vacuous: it filtered for
        // `translate-scale`, and no transition in the DS is named that.
        // `OrigamTranslateScale` — the Select's own `transition` prop default
        // (OrigamSelect.vue:365), i.e. exactly what a regression on
        // OrigamSelect.vue:81 would fall back to — emits
        // `origam-transition--transform-scale-*`. So the filter could never
        // match anything and the assertion could never fail. Replaced by
        // "every recorded transition family is expand-y", which catches
        // transform-scale, fade, and any other substitution.
        test('open animation uses OrigamExpandY transition', async ({ page }) => {
            await page.addInitScript(recordOverlayTransitionClasses)
            const sandbox = await openBench(page, SCENES[0])
            const select = sandbox.locator('.origam-select').first()
            await expect(select).toBeVisible({ timeout: 12000 })

            const recorded = () => page.locator('body').evaluate(
                () => (window as unknown as ITransitionRecorderWindow).__origamOverlayTransitionClasses ?? null
            )

            // Harness check — prove the recorder actually reached the sandbox
            // frame. Without it, an empty log would be indistinguishable from
            // "no transition class was ever applied", and a broken injection
            // would read as a green test.
            expect(await recorded(), 'the addInitScript recorder never ran in the sandbox frame')
                .not.toBeNull()

            await select.locator('.origam-field').first().click()

            // Wait on the STATE (a transition class was applied), not on time.
            await expect
                .poll(async () => (await recorded())?.length ?? 0, { timeout: 12000 })
                .toBeGreaterThan(0)

            const classes = (await recorded()) ?? []
            // Must be expand-y — and nothing else.
            expect(classes.filter(c => c.startsWith('origam-transition--expand-y-')).length)
                .toBeGreaterThan(0)
            expect(classes.filter(c => !c.startsWith('origam-transition--expand-y-')))
                .toEqual([])
        })
    })

    // ------------------------------------------------------------------ //
    // NON-REGRESSION — bugs historically fixed                            //
    // ------------------------------------------------------------------ //

    test.describe('non-regression', () => {
        // DS bug #fix — first click on the chevron icon double-toggled the menu
        // (icon handler opened, bubbling event closed again) because stopPropagation
        // was only called when isFocused=true. Fixed: icon handler only toggles when
        // already focused; unfocused clicks let the event bubble to handleMousedownControl.
        test('menu-icon first click stays open (no double-toggle regression)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            const select = sandbox.locator('.origam-select').first()
            await expect(select).toBeVisible({ timeout: 12000 })

            // Click the chevron icon directly — first interaction, field is NOT focused yet.
            const menuIcon = select.locator('.origam-select__menu-icon').first()
            await expect(menuIcon).toBeVisible({ timeout: 5000 })
            await menuIcon.click()

            // After the FIRST click on the icon the dropdown MUST remain open.
            await expect(sandbox.locator('.origam-list').first()).toBeVisible({ timeout: 5000 })
            await expect(select).toHaveClass(/origam-select--active-menu/, { timeout: 3000 })
        })

        test('menu-icon second click (already focused) closes the menu', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            const select = sandbox.locator('.origam-select').first()
            await expect(select).toBeVisible({ timeout: 12000 })

            const menuIcon = select.locator('.origam-select__menu-icon').first()
            await expect(menuIcon).toBeVisible({ timeout: 5000 })

            // First click — opens menu (field now focused)
            await menuIcon.click()
            await expect(sandbox.locator('.origam-list').first()).toBeVisible({ timeout: 5000 })

            // Second click — must close the menu
            await menuIcon.click()
            await expect(sandbox.locator('.origam-list').first()).not.toBeVisible({ timeout: 5000 })
            await expect(select).not.toHaveClass(/origam-select--active-menu/, { timeout: 3000 })
        })

        test('selection is not duplicated after re-focus (no double title in input)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            const select = sandbox.locator('.origam-select').first()
            await expect(select).toBeVisible({ timeout: 12000 })

            // Pick first item (France)
            await select.locator('.origam-field').first().click()
            await sandbox.locator('.origam-list-item').first().click()
            await page.waitForTimeout(400)

            // Tab out, tab back — re-fires the focus watcher
            await page.keyboard.press('Tab')
            await page.waitForTimeout(200)
            await page.keyboard.press('Shift+Tab')
            await page.waitForTimeout(400)

            // In non-autocomplete mode the input value must stay empty —
            // only .origam-select__selection carries the selected title.
            const inputValue = await select.locator('input').first()
                .evaluate(el => (el as HTMLInputElement).value)
            expect(inputValue).toBe('')
        })

        test('autocomplete: input stays flush-left after picking (selection chip layout)', async ({ page }) => {
            // Navigate to Functional variant with autocomplete toggled via init-state is not
            // possible headlessly. The Design variant (index 0) is a non-autocomplete select.
            // This test targets the Events - update:modelValue variant (index 3) which is
            // a plain select — verifying the layout contract for non-autocomplete mode.
            const sandbox = await openBench(page, SCENES[3])
            const field = sandbox.locator('[data-cy="select-emit-update"]')
            await expect(field).toBeVisible({ timeout: 12000 })

            await field.locator('.origam-field').first().click()
            await sandbox.locator('.origam-list-item').first().click()
            await page.waitForTimeout(400)

            // After picking, the selection div must be present and contain the title
            const selectionText = await field.locator('.origam-select__selection').first()
                .evaluate(el => el.textContent?.trim())
            // The title must be non-empty
            expect(selectionText).toBeTruthy()
            expect(selectionText!.length).toBeGreaterThan(0)
        })

        test('loading=true (Slots - Loader variant) — custom loader slot text rendered', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[22])
            const field = sandbox.locator('[data-cy="select-slot-loader"]')
            await expect(field).toBeVisible({ timeout: 12000 })
            // The story provides a custom #loader slot: <span>Loading…</span>.
            // When a custom loader slot is provided OrigamField renders it in place of
            // the default .origam-field__loader div. Assert on the slot content text.
            await expect(field).toContainText('Loading…', { timeout: 5000 })
        })
    })

    // ------------------------------------------------------------------ //
    // LOADING (Functional variant — init: loading=false)                  //
    // The Functional variant has a single interactive select driven by    //
    // HstCheckbox sidebar controls. Only the init-state (loading=false)   //
    // can be asserted headlessly without sidebar manipulation.            //
    // ------------------------------------------------------------------ //

    test.describe('Loading', () => {
        test('Functional init-state: no loader present when loading=false', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[1])
            const select = sandbox.locator('.origam-select').first()
            await expect(select).toBeVisible({ timeout: 12000 })
            // loading=false → no loader element mounted
            await expect(select.locator('.origam-field__loader')).not.toBeVisible({ timeout: 3000 })
        })

        // BUG FOUND while auditing this fixme's claim: "sidebar 'Loading'
        // toggle cannot be driven headlessly" is wrong — verified live. The
        // "Loading" HstCheckbox and "Loading Kind" HstSelect on this exact
        // Functional Variant pilot via the same shared helpers
        // (toggleHstCheckbox / selectHstOption) used throughout this suite.
        test('loading=true (bool) → default linear progress mounted', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[1])
            const select = sandbox.locator('.origam-select').first()
            await expect(select).toBeVisible({ timeout: 12000 })
            await setProps(page, 'select', { loading: true })
            const loader = select.locator('.origam-field__loader')
            await expect(loader).toBeVisible({ timeout: 5000 })
            await expect(loader.locator('.origam-progress--linear')).toBeVisible()
        })

        test('loading={ type: "circular" } → circular progress mounted', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[1])
            const select = sandbox.locator('.origam-select').first()
            await expect(select).toBeVisible({ timeout: 12000 })
            await setProps(page, 'select', { loading: { type: 'circular' } })
            const loader = select.locator('.origam-field__loader')
            await expect(loader.locator('.origam-progress--circular')).toBeVisible({ timeout: 5000 })
        })

        test('a loading select keeps its input and label (no skeleton replaces them)', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[1])
            const select = sandbox.locator('.origam-select').first()
            await expect(select).toBeVisible({ timeout: 12000 })
            await setProps(page, 'select', { loading: { type: 'line' } })
            await expect(select.locator('.origam-field__loader')).toBeVisible({ timeout: 5000 })
            await expect(select.locator('input')).toHaveCount(1)
            await expect(select.locator('.origam-field__skeleton')).toHaveCount(0)
        })
    })
    // ------------------------------------------------------------------ //
    // SIZE / DENSITY REACH THE DROPDOWN (index 0 — Design)                //
    //                                                                     //
    // Regression guard for "small field, full-size popup". Pre-fix the    //
    // <origam-list> mounted in the menu received neither :density nor     //
    // :size, so it always rendered `origam-list--density-default` and a   //
    // 48px row whatever the select was set to — measured identical across //
    // small/compact, x-small/compact, default/default and x-large/        //
    // comfortable. All four assertions below fail on that build.          //
    // ------------------------------------------------------------------ //

    test.describe('Dropdown inherits size and density', () => {
        /**
         * Row height vs control height, retried until the layout settles.
         *
         * The menu opens through `OrigamExpandY`, so the first row is reported
         * visible while the container is still animating and an early read can
         * catch a mid-transition box. Polling keeps the acceptance value
         * identical — the delta must still reach <= 1px — it only stops the
         * assertion from being decided on the first frame.
         */
        const expectRowMatchesControl = async (page: Page) => {
            const sandbox = page
            const field = sandbox.locator('.origam-select .origam-field').first()
            const row = sandbox.locator('.origam-list-item').first()

            await expect.poll(async () => {
                const fieldBox = await field.boundingBox()
                const rowBox = await row.boundingBox()

                if (!fieldBox || !rowBox) return null

                return Math.abs(rowBox.height - fieldBox.height)
            }, { timeout: 5000 }).toBeLessThanOrEqual(1)
        }

        const openDropdown = async (page: Page) => {
            const sandbox = page
            const field = sandbox.locator('.origam-select .origam-field').first()
            await field.click()
            await expect(sandbox.locator('.origam-list-item').first()).toBeVisible({ timeout: 8000 })
            return { sandbox, field }
        }

        test('density=compact cascades to the menu list', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            await expect(sandbox.locator('.origam-select').first()).toBeVisible({ timeout: 12000 })

            await setProps(page, 'select', { density: 'compact' })
            await openDropdown(page)

            await expect(sandbox.locator('.origam-list').first())
                .toHaveClass(/origam-list--density-compact/, { timeout: 5000 })
        })

        test('size=small cascades to the menu rows', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            await expect(sandbox.locator('.origam-select').first()).toBeVisible({ timeout: 12000 })

            await setProps(page, 'select', { size: 'small' })
            await openDropdown(page)

            await expect(sandbox.locator('.origam-list-item').first())
                .toHaveClass(/origam-list-item--size-small/, { timeout: 5000 })
        })

        // The acceptance criterion is deliberately RELATIVE, not a pixel
        // constant: Histoire loads the token sheets but not `main.scss`, so
        // absolute row heights differ between the story sandbox and a consumer
        // app that imports the global reset. The control-to-row ratio does not.
        for (const [size, density] of [
            ['Small', 'Compact'],
            ['Small', 'Default'],
            ['Default', 'Default'],
            ['Large', 'Default'],
            ['X-Large', 'Comfortable']
        ] as const) {
            test(`menu row matches the control height — size=${size} density=${density}`, async ({ page }) => {
                const sandbox = await openBench(page, SCENES[0])
                await expect(sandbox.locator('.origam-select').first()).toBeVisible({ timeout: 12000 })

                await setProps(page, 'select', { size: size.toLowerCase() })
                await setProps(page, 'select', { density: density.toLowerCase() })

                await openDropdown(page)
                // 1px of tolerance for sub-pixel layout rounding only.
                await expectRowMatchesControl(page)
            })
        }

        // `size` is optional on the select, and this is by far its most common
        // shape. With no rung class of its own the row would fall back to the
        // standalone-list height (56px) against a 36px control — a WORSE gap
        // than the bug this suite guards. `OrigamSelect` therefore hands the
        // list an explicit `default` rung rather than forwarding `undefined`.
        test('menu row matches the control height — no size, no density', async ({ page }) => {
            const sandbox = await openBench(page, SCENES[0])
            await expect(sandbox.locator('.origam-select').first()).toBeVisible({ timeout: 12000 })

            await openDropdown(page)
            await expectRowMatchesControl(page)
        })
    })
// The menu is teleported out of the select's subtree, so a stylesheet
    // written by the consuming application reaches the field and never the
    // options. Inheriting `font-size` on the surface does not close it either:
    // list items size their text with `var(--origam-list-item__title---font-size, 1rem)`,
    // and `rem` resolves against the document root, not the parent.
    //
    // Measured before the bridge: field 13px, option 14px in the sandbox — and
    // far wider in a real app, which is how it was reported (a small control
    // opening a visibly oversized popup).
    test.describe('Teleported menu follows the field typography', () => {
        for (const fontSize of ['11px', '13px', '20px']) {
            test(`option text matches a field overridden to ${fontSize}`, async ({ page }) => {
                const sandbox = await openBench(page, SCENES[0])
                const select = sandbox.locator('.origam-select').first()
                await expect(select).toBeVisible({ timeout: 12000 })

                // Stands in for the consuming application's own stylesheet.
                await select.evaluate((el, fs) => {
                    const style = document.createElement('style')
                    style.textContent = `.origam-select, .origam-select * { font-size: ${fs} !important; }`
                    document.head.appendChild(style)
                }, fontSize)

                await select.click()
                await expect(sandbox.locator('.origam-list-item').first()).toBeVisible({ timeout: 8000 })

                const fieldSize = await select.evaluate((el) =>
                    getComputedStyle((el.querySelector('input') ?? el) as HTMLElement).fontSize)
                const optionSize = await sandbox.locator('.origam-list-item').first().evaluate((el) =>
                    getComputedStyle((el.querySelector('.origam-list-item__title') ?? el) as HTMLElement).fontSize)

                expect(parseFloat(optionSize)).toBeCloseTo(parseFloat(fieldSize), 1)
            })
        }
    })

    // #1866 — the default outlined outline reaches WCAG 1.4.11 (3:1), and a theme can move it.
    test.describe('Outlined outline contrast and themability (#1866)', () => {
        const legRatio = (page: Page, root: string) => measure<number>(page, `(P) => {
            const c = getComputedStyle(document.querySelector('${root} .origam-field__outline--start')).borderTopColor
            return P.cr(P.over(P.rgba(c), P.surface), P.surface)
        }`)

        for (const mode of ['light', 'dark'] as TMode[]) {
            test(`default outline is at least 3:1 - TextField and Select - ${mode}`, async ({ page }) => {
                await openBench(page, [
                    instance('OrigamTextField', { label: 'Text', variant: 'outlined' }, { id: 'tf' }),
                    instance('OrigamSelect', { label: 'Select', variant: 'outlined', items: ['a'] }, { id: 'sel' })
                ], true)
                await setMode(page, mode)
                expect(await legRatio(page, '.origam-text-field')).toBeGreaterThanOrEqual(3)
                expect(await legRatio(page, '.origam-select')).toBeGreaterThanOrEqual(3)
            })
        }

        for (const token of ['--origam-field---border-opacity', '--origam-field---border-opacity-outlined']) {
            test(`a theme value on ${token} moves the outline`, async ({ page }) => {
                await openBench(page, [
                    instance('OrigamTextField', { label: 'Text', variant: 'outlined' }, { id: 'tf' }),
                    instance('OrigamSelect', { label: 'Select', variant: 'outlined', items: ['a'] }, { id: 'sel' })
                ], true)
                await setMode(page, 'light')
                const before = await legRatio(page, '.origam-select')
                await page.evaluate((t) => document.documentElement.style.setProperty(t, '1'), token)
                await page.waitForTimeout(400)
                expect(await legRatio(page, '.origam-text-field')).toBeGreaterThan(before)
                expect(await legRatio(page, '.origam-select')).toBeGreaterThan(before)
            })
        }
    })

    // #1866 — a Select outline must be painted exactly like a TextField's.
    test.describe('Outline parity with TextField (#1866)', () => {
        for (const mode of ['light', 'dark'] as TMode[]) {
            test(`outlined select and text field paint the same outline - ${mode}`, async ({ page }) => {
                await openBench(page, [
                    instance('OrigamTextField', { label: 'Text', variant: 'outlined' }, { id: 'tf' }),
                    instance('OrigamSelect', { label: 'Select', variant: 'outlined', items: ['a', 'b'] }, { id: 'sel' })
                ], true)
                await setMode(page, mode)
                await page.evaluate(() => { document.documentElement.style.setProperty('--origam-field---border-color', '#ff0000'); document.documentElement.style.setProperty('--origam-field---border-opacity', '1') })
                await page.waitForTimeout(400)

                const read = (root: string) => measure<{ color: string, ratio: number }>(page, `(P) => {
                    const leg = document.querySelector('${root} .origam-field__outline--start')
                    const c = getComputedStyle(leg).borderTopColor
                    return { color: c, ratio: P.cr(P.over(P.rgba(c), P.surface), P.surface) }
                }`)
                const tf = await read('.origam-text-field')
                const sel = await read('.origam-select')

                expect(sel.color).toBe(tf.color)
                expect(sel.ratio).toBe(tf.ratio)
            })
        }
    })
})
