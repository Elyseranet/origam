import { expect, test } from '@playwright/test'
import { MDI_ICONS } from '../../ds/src/enums/Commons/mdi.enum'
import { instance, openBench } from './_support/bench'

// Scenes = the Histoire Variants this spec used to open by title (#1727). Each Variant wraps the component in a padded
// `div`, some with a `data-cy` of their own: a native `html:div` carries it.
const CW = (props: Record<string, unknown>, extra: Record<string, unknown> = {}) => instance('OrigamConfirmWrapper', props, extra)
const SHELL = (cy: string | undefined, child: ReturnType<typeof instance>) =>
    instance('html:div', { ...(cy ? { 'data-cy': cy } : {}), style: 'padding: 24px; max-width: 500px;' }, { id: 'shell', children: { default: [child] } })
const SCENES = {
    field: SHELL('confirm-wrapper-default', CW({ field: 'text-field', defaults: { label: 'Email' }, 'data-cy': 'confirm-wrapper-default-input', modelValue: '', confirm: '' })),
    direction: SHELL(undefined, CW({ field: 'text-field', defaults: { label: 'Email' }, direction: 'horizontal', 'data-cy': 'confirm-wrapper-direction', modelValue: '', confirm: '' })),
    label: SHELL(undefined, CW({ label: 'Email address', confirmLabel: 'Confirm email', prependIcon: MDI_ICONS.HEART, field: 'text-field', 'data-cy': 'confirm-wrapper-label', modelValue: '', confirm: '' })),
    states: SHELL(undefined, CW({ field: 'text-field', defaults: { label: 'Disabled' }, disabled: true, 'data-cy': 'confirm-wrapper-states', modelValue: '', confirm: '' })),
    validation: instance('html:div', { style: 'padding: 24px; max-width: 400px;' }, {
        id: 'validation-shell',
        children: { default: [
            CW({ field: 'text-field', defaults: { label: 'Password', type: 'password' }, 'data-cy': 'confirm-wrapper-validation', modelValue: '', confirm: '' }),
            instance('html:p', { 'data-cy': 'confirm-wrapper-validation-status' }, { id: 'status', slotContent: 'Match' })
        ] }
    }),
    header: SHELL(undefined, CW({ field: 'text-field', defaults: { label: 'Email' }, 'data-cy': 'confirm-wrapper-slot-header', modelValue: '', confirm: '' }, {
        id: 'cw', slotTexts: { header: 'Custom header slot' }
    })),
    slots: SHELL(undefined, CW({ modelValue: '', confirm: '' }, {
        id: 'cw',
        children: {
            default: [instance('OrigamTextField', { label: 'Custom primary', 'data-cy': 'confirm-wrapper-custom-field' }, { id: 'primary' })],
            confirm: [instance('OrigamTextField', { label: 'Confirm custom', 'data-cy': 'confirm-wrapper-confirm-field' }, { id: 'confirm-field' })]
        }
    })),
    emit: SHELL(undefined, CW({ field: 'text-field', defaults: { label: 'Email' }, 'data-cy': 'confirm-wrapper-emit', modelValue: '', confirm: '' })),
    playground: SHELL('confirm-wrapper-playground', CW({ label: 'Email', direction: 'vertical', disabled: false, readonly: false, error: false, centerAffix: true, field: 'text-field', defaults: { label: 'Email' }, 'data-cy': 'confirm-wrapper-playground-input', modelValue: '', confirm: '' })),
    design: SHELL(undefined, CW({ label: 'Email', direction: 'vertical', field: 'text-field', modelValue: '', confirm: '' }))
}

test.describe('OrigamConfirmWrapper', () => {
	test('Default (field shorthand) — wrapper renders with two inputs', async ({ page }) => {
		const sandbox = await openBench(page, SCENES.field)
		// `confirm-wrapper-default` is the OUTER fixture <div> with
		// padding/max-width — the OrigamConfirmWrapper sits inside it
		// and carries the data-cy `confirm-wrapper-default-input`. Assert
		// the wrapper class on the actual component, not on the styling
		// container (which has no class). Pre-fix the test asserted the
		// class on the outer div and only ever passed by mistake when
		// the suite was first written.
		const fixture = sandbox.locator('[data-cy="confirm-wrapper-default"]')
		await expect(fixture).toBeVisible({ timeout: 5000 })
		const wrapper = sandbox.locator('[data-cy="confirm-wrapper-default-input"]')
		await expect(wrapper).toHaveClass(/origam-confirm-wrapper/, { timeout: 3000 })
	})

	test('Direction — wrapper renders with direction variant', async ({ page }) => {
		const sandbox = await openBench(page, SCENES.direction)
		const wrapper = sandbox.locator('[data-cy="confirm-wrapper-direction"]')
		await expect(wrapper).toBeVisible({ timeout: 5000 })
	})

	test('Label and prepend icon — wrapper with label renders', async ({ page }) => {
		const sandbox = await openBench(page, SCENES.label)
		const wrapper = sandbox.locator('[data-cy="confirm-wrapper-label"]')
		await expect(wrapper).toBeVisible({ timeout: 5000 })
	})

	test('States — wrapper renders with state controls', async ({ page }) => {
		const sandbox = await openBench(page, SCENES.states)
		const wrapper = sandbox.locator('[data-cy="confirm-wrapper-states"]')
		await expect(wrapper).toBeVisible({ timeout: 5000 })
	})

	test('Validation — wrapper renders with validation status', async ({ page }) => {
		const sandbox = await openBench(page, SCENES.validation)
		const wrapper = sandbox.locator('[data-cy="confirm-wrapper-validation"]')
		await expect(wrapper).toBeVisible({ timeout: 5000 })
		const status = sandbox.locator('[data-cy="confirm-wrapper-validation-status"]')
		await expect(status).toBeVisible({ timeout: 5000 })
	})

	test('Slot — header — custom header renders inside wrapper', async ({ page }) => {
		const sandbox = await openBench(page, SCENES.header)
		const wrapper = sandbox.locator('[data-cy="confirm-wrapper-slot-header"]')
		await expect(wrapper).toBeVisible({ timeout: 5000 })
	})

	test('Slot — default + confirm — custom fields render', async ({ page }) => {
		const sandbox = await openBench(page, SCENES.slots)
		const field = sandbox.locator('[data-cy="confirm-wrapper-custom-field"]')
		await expect(field).toBeVisible({ timeout: 5000 })
		const confirmField = sandbox.locator('[data-cy="confirm-wrapper-confirm-field"]')
		await expect(confirmField).toBeVisible({ timeout: 5000 })
	})

	test('Emit — update:modelValue — wrapper renders for emit test', async ({ page }) => {
		const sandbox = await openBench(page, SCENES.emit)
		const wrapper = sandbox.locator('[data-cy="confirm-wrapper-emit"]')
		await expect(wrapper).toBeVisible({ timeout: 5000 })
	})

	test('Playground — wrapper renders with all controls', async ({ page }) => {
		const sandbox = await openBench(page, SCENES.playground)
		const fixture = sandbox.locator('[data-cy="confirm-wrapper-playground"]')
		await expect(fixture).toBeVisible({ timeout: 5000 })
		// Assert the class on the actual OrigamConfirmWrapper, not on
		// the outer fixture <div>. See note in `Default` test above.
		const wrapper = sandbox.locator('[data-cy="confirm-wrapper-playground-input"]')
		await expect(wrapper).toHaveClass(/origam-confirm-wrapper/, { timeout: 3000 })
	})

	/**
	 * Root `id` was computed (`props.id || 'origam-confirm-wrapper-<uid>'`,
	 * feeding `messagesId`) but never BOUND on the actual root `<div>` — the
	 * derived value existed only in JS, the DOM never carried it (classeur
	 * C6, gravité majeur). Verified with `variantId` navigation (no click +
	 * networkidle round-trip needed for a static id read).
	 */
	test('Root carries its own id, and messagesId derives from it (id-forwarding)', async ({ page }) => {
		const sandbox = await openBench(page, SCENES.design)
		const wrapper = sandbox.locator('.origam-confirm-wrapper').first()
		await expect(wrapper).toBeVisible({ timeout: 20000 })

		const id = await wrapper.getAttribute('id')
		expect(id).toBeTruthy()
		expect(id).toMatch(/^origam-confirm-wrapper-/)

		const messages = wrapper.locator('.origam-confirm-wrapper__details .origam-messages').first()
		await expect(messages).toHaveAttribute('id', `${id}-messages`)
	})
})
