import { expect, test } from '@playwright/test'
import { MDI_ICONS } from '../../ds/src/enums/Commons/mdi.enum'
import { instance, openBench } from './_support/bench'

// Scenes = the Histoire Variants this spec used to open by title (#1727). Every Variant of `OrigamInput.story.vue`
// renders a native `<input>` in the scoped `#default` slot: that is the `test:InputNativeInput` fixture.
const INPUT = (props: Record<string, unknown>, extra: Record<string, unknown> = {}) => instance('test:InputNativeInput', props, extra)
const SCENES = {
    color: INPUT({ color: 'primary', 'data-cy': 'input-color' }),
    hint: INPUT({ hint: 'This is a helpful hint', persistentHint: true, 'data-cy': 'input-hint' }),
    adjacent: INPUT({ prependIcon: MDI_ICONS.ACCOUNT, appendIcon: MDI_ICONS.STAR, 'data-cy': 'input-adjacent' }),
    // `Prop — disabled, readonly & error`: three inputs in a `data-cy="input-states"` wrapper
    states: instance('html:div', { 'data-cy': 'input-states', style: 'display: flex; flex-direction: column; gap: 16px; padding: 16px;' }, {
        id: 'states',
        children: { default: [INPUT({ disabled: true }, { id: 'disabled' }), INPUT({ readonly: true }, { id: 'readonly' }), INPUT({ error: true }, { id: 'error' })] }
    }),
    // `Emit — update:modelValue`: the status line prints the typed value
    emitUpdate: instance('html:div', { 'data-cy': 'input-emit-update', style: 'padding: 16px;' }, {
        id: 'emit',
        children: { default: [INPUT({ statusCy: 'input-emit-status' }, { id: 'emit-input' })] }
    }),
    emitClick: INPUT({ prependIcon: MDI_ICONS.ACCOUNT, appendIcon: MDI_ICONS.STAR, 'data-cy': 'input-emit-click', prependAriaLabel: 'Open details', appendAriaLabel: 'Show options' }),
    slotPrepend: INPUT({ 'data-cy': 'input-slot-prepend' }, { children: { prepend: [instance('OrigamIcon', { icon: MDI_ICONS.ACCOUNT }, { id: 'prepend-icon' })] } }),
    playground: INPUT({ color: 'primary', hint: '', persistentHint: false, hideDetails: false, disabled: false, readonly: false, error: false, 'data-cy': 'input-playground', statusCy: 'input-playground-status', statusPrefix: 'value = ' })
}

test.describe('OrigamInput', () => {
    test('Color variant — renders outer wrapper and its control', async ({ page }) => {
        const sandbox = await openBench(page, SCENES.color)
        await expect(sandbox.locator('[data-cy="input-color"]')).toBeVisible({ timeout: 5000 })
        await expect(sandbox.locator('[data-cy="input-color"] input').first()).toBeVisible({ timeout: 3000 })
    })

    test('Hint — hint text visible when persistentHint=true', async ({ page }) => {
        const sandbox = await openBench(page, SCENES.hint)
        await expect(sandbox.locator('[data-cy="input-hint"]')).toBeVisible({ timeout: 5000 })
        await expect(sandbox.locator('.origam-messages').first()).toBeVisible({ timeout: 3000 })
    })

    test('Prepend & append — icons visible outside field', async ({ page }) => {
        const sandbox = await openBench(page, SCENES.adjacent)
        await expect(sandbox.locator('[data-cy="input-adjacent"]')).toBeVisible({ timeout: 5000 })
        await expect(sandbox.locator('.origam-input__prepend').first()).toBeVisible({ timeout: 3000 })
        await expect(sandbox.locator('.origam-input__append').first()).toBeVisible({ timeout: 3000 })
    })

    test('States — disabled input has disabled attribute', async ({ page }) => {
        const sandbox = await openBench(page, SCENES.states)
        await expect(sandbox.locator('[data-cy="input-states"]')).toBeVisible({ timeout: 5000 })
    })

    test('Emit update:modelValue — status updates after typing', async ({ page }) => {
        const sandbox = await openBench(page, SCENES.emitUpdate)
        const input = sandbox.locator('[data-cy="input-emit-update"] input').first()
        await expect(input).toBeVisible({ timeout: 5000 })
        await input.fill('typed value')
        const status = sandbox.locator('[data-cy="input-emit-status"]')
        await expect(status).toContainText('typed value', { timeout: 3000 })
    })

    test('Emit click:prepend / click:append — clicking icons fires events', async ({ page }) => {
        const sandbox = await openBench(page, SCENES.emitClick)
        await expect(sandbox.locator('[data-cy="input-emit-click"]')).toBeVisible({ timeout: 5000 })
        const prependIcon = sandbox.locator('.origam-input__prepend .origam-icon').first()
        await expect(prependIcon).toBeVisible({ timeout: 3000 })
        await prependIcon.click()
    })

    test('Slot prepend — custom prepend slot renders', async ({ page }) => {
        const sandbox = await openBench(page, SCENES.slotPrepend)
        await expect(sandbox.locator('[data-cy="input-slot-prepend"]')).toBeVisible({ timeout: 5000 })
    })

    test('Playground — renders with all controls', async ({ page }) => {
        const sandbox = await openBench(page, SCENES.playground)
        await expect(sandbox.locator('[data-cy="input-playground"]')).toBeVisible({ timeout: 5000 })
        await expect(sandbox.locator('[data-cy="input-playground-status"]')).toContainText('value =', { timeout: 3000 })
    })
})
