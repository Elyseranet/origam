import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * #1850 / #1857 — attributs natifs d'input déclarés sur OrigamTextField.
 * Chaque prop typée doit ARRIVER sur le vrai `<input>`, et les composants qui
 * relaient leurs props vers TextField (`filterPropsOf`) ne doivent pas faire
 * fuiter leurs homonymes (`Select.autocomplete` / `multiple`, `NumberField.min|max|step`).
 */
const ATTRS = {
    inputMode: 'numeric',
    pattern: '[0-9]{6}',
    autocomplete: 'one-time-code',
    autocapitalize: 'off',
    enterkeyhint: 'done',
    min: 1,
    max: 9,
    step: 2,
    list: 'opts',
    multiple: true,
    accept: 'image/*'
}

test.describe('Attributs natifs de l\'input (#1857)', () => {
    test.setTimeout(45000)

    test('TextField relaie chaque prop typée à l\'<input>', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamTextField', { label: 'Code', ...ATTRS }))
        const input = sandbox.locator('input').first()
        await expect(input).toBeVisible({ timeout: 12000 })
        await expect(input).toHaveAttribute('inputmode', 'numeric')
        await expect(input).toHaveAttribute('pattern', '[0-9]{6}')
        await expect(input).toHaveAttribute('autocomplete', 'one-time-code')
        await expect(input).toHaveAttribute('autocapitalize', 'off')
        await expect(input).toHaveAttribute('enterkeyhint', 'done')
        await expect(input).toHaveAttribute('min', '1')
        await expect(input).toHaveAttribute('max', '9')
        await expect(input).toHaveAttribute('step', '2')
        await expect(input).toHaveAttribute('list', 'opts')
        await expect(input).toHaveAttribute('multiple', '')
        await expect(input).toHaveAttribute('accept', 'image/*')
    })

    test('TextField sans ces props : aucun de ces attributs sur l\'<input>', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamTextField', { label: 'Plain' }))
        const input = sandbox.locator('input').first()
        await expect(input).toBeVisible({ timeout: 12000 })
        for (const name of ['inputmode', 'pattern', 'autocomplete', 'autocapitalize', 'enterkeyhint', 'min', 'max', 'step', 'list', 'multiple', 'accept']) {
            await expect(input).not.toHaveAttribute(name, /.*/)
        }
    })

    test('la forme lowercase `inputmode` (attribut) arrive toujours sur l\'<input>', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamTextField', { label: 'Code', inputmode: 'tel' }))
        await expect(sandbox.locator('input').first()).toHaveAttribute('inputmode', 'tel', { timeout: 12000 })
    })

    test('PasswordField : autocomplete natif arrive sur l\'<input>', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamPasswordField', { label: 'Pwd', autocomplete: 'current-password' }))
        await expect(sandbox.locator('input').first()).toHaveAttribute('autocomplete', 'current-password', { timeout: 12000 })
    })

    test('Select : `autocomplete` (booléen combobox) et `multiple` ne fuient pas sur l\'<input>', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamSelect', { label: 'Pick', items: ['a', 'b'], autocomplete: true, multiple: true }))
        const input = sandbox.locator('input').first()
        await expect(input).toBeVisible({ timeout: 12000 })
        await expect(input).not.toHaveAttribute('autocomplete', /.*/)
        await expect(input).not.toHaveAttribute('multiple', /.*/)
        await expect(input).toHaveAttribute('aria-autocomplete', 'list')
    })

    test('NumberField : min/max/step restent des props de NumberField, pas des attributs de l\'<input>', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamNumberField', { label: 'Qty', modelValue: 3, min: 1, max: 9, step: 2 }))
        const input = sandbox.locator('input').first()
        await expect(input).toBeVisible({ timeout: 12000 })
        await expect(input).toHaveAttribute('aria-valuemin', '1')
        for (const name of ['min', 'max', 'step']) {
            await expect(input).not.toHaveAttribute(name, /.*/)
        }
    })
})
