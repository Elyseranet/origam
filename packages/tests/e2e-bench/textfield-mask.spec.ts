import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

// Variant `Prop — mask (built-in patterns)` is the `test:TextFieldMaskBuiltin` fixture (#1727, G3):
// its status line reads the `@complete` payload back, which a JSON scene cannot wire.
const SCENE = instance('test:TextFieldMaskBuiltin')

// NOTE ON SCOPE: this file used to carry 6 additional `test.fixme` cases
// (phone:fr @complete, credit-card Luhn valid/invalid, backspace, @valid
// emit, custom pattern) blamed on either "Playwright synthetic input" or a
// "DS race condition". Both diagnoses were wrong — the actual cause is a
// Histoire double-mount of the story's `<script setup>` (2 Vue Suspense
// warnings for a single `<input>` in the DOM), which puts two component
// instances in control of one native input element. That topology cannot
// occur in a real consumer app (a single `<OrigamTextField>` mount never
// shares its `<input>` with a second instance), so it belongs to Histoire's
// dev harness, not the design system.
//
// That coverage now lives in
// `packages/tests/TU/components/TextField/OrigamTextField.mask.spec.ts`
// (Vitest + `@vue/test-utils`), which mounts exactly one component instance
// per test — the realistic topology, and the one that removes the
// double-mount confound entirely. See that file's header comment for the
// full measurement writeup. Do not re-add masked-input keystroke coverage
// here without re-reading it first: promoting it back to a live Histoire
// e2e spec resurrects the same false positive.
test.describe('OrigamTextField — mask', () => {

    test('phone:fr — partial value (4 digits) is not complete', async ({ page }) => {
        const sandbox = await openBench(page, SCENE)
        const wrapper = sandbox.locator('[data-cy="textfield-mask-builtin"]')
        const input = wrapper.locator('input').first()
        await input.click()
        await input.fill('')
        await input.type('1234', { delay: 10 })

        const status = sandbox.locator('[data-cy="textfield-mask-builtin-status"]')
        await expect(status).toContainText('complete = false')
    })

    // Added by the migration (#1727): the Histoire test only ever read the INITIAL `complete = false`, so it could not
    // tell a `complete` emit that never fires from one that fires with the wrong value.
    test('phone:fr — a full number (10 digits) IS complete', async ({ page }) => {
        const sandbox = await openBench(page, SCENE)
        const input = sandbox.locator('[data-cy="textfield-mask-builtin"]').locator('input').first()
        await input.click()
        await input.pressSequentially('0612345678', { delay: 10 })

        await expect(sandbox.locator('[data-cy="textfield-mask-builtin-status"]')).toContainText('complete = true')
    })

    test('paste "06.12.34.56.78" — dots are stripped and mask is applied', async ({ page }) => {
        const sandbox = await openBench(page, SCENE)
        const wrapper = sandbox.locator('[data-cy="textfield-mask-builtin"]')
        const input = wrapper.locator('input').first()
        await input.click()
        await input.fill('')

        // Programmatic paste — set clipboard via evaluate then dispatch
        await input.evaluate((el: HTMLInputElement) => {
            const ev = new ClipboardEvent('paste', {
                clipboardData: new DataTransfer(),
                bubbles: true,
                cancelable: true,
            })
            ev.clipboardData?.setData('text', '06.12.34.56.78')
            el.dispatchEvent(ev)
        })

        // After paste, input should display the formatted value.
        await expect(input).toHaveValue('06 12 34 56 78', { timeout: 3000 })
    })
})
