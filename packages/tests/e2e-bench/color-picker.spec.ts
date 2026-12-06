import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * Migre de Histoire vers le banc (#1727). Variants OrigamColorPicker (0-based) :
 *   0  → Design
 *   1  → Functional
 *   2  → Events - update:modelValue
 *   3  → Events - update:mode
 *   4  → Slots - Default
 *   5  → Slots - Title
 *   6  → Slots - Header
 *   7  → Slots - Actions
 *   8  → Default (playground)
 */

// Scenes = the Histoire Variants this spec used to open by index (#1727).
// The story wraps each one in a padded flex div, which no assertion reads.
const COLOR = '#42a5f5'
const VARIANT: Record<number, ReturnType<typeof instance>> = {
    1: instance('OrigamColorPicker', { modelValue: COLOR, hideCanvas: false, hideSliders: false, hideInputs: false, showSwatches: false, mode: 'rgba', swatchesMaxHeight: 150, disabled: false }),
    2: instance('OrigamColorPicker', { modelValue: COLOR }),
    5: instance('OrigamColorPicker', { modelValue: COLOR }, { slotTexts: { title: 'Pick a colour' } }),
    7: instance('OrigamColorPicker', { modelValue: COLOR }, {
        children: { actions: [
            instance('OrigamBtn', { color: 'primary', text: 'Apply', size: 'small' }, { id: 'apply' }),
            instance('OrigamBtn', { text: 'Cancel', size: 'small' }, { id: 'cancel' })
        ] }
    }),
    8: instance('OrigamColorPicker', { modelValue: COLOR, canvasHeight: 150, canvasWidth: '100%', hideCanvas: false, hideSliders: false, hideInputs: false, showSwatches: false, mode: 'rgba', swatchesMaxHeight: 150 })
}

test.describe('OrigamColorPicker', () => {
    test.setTimeout(45000)

    /*
     * Ce test remplace CINQ tests qui portaient des noms différents
     * (`hideCanvas`, `mode`, `sliders / inputs`, `swatches`, `canvas area`) et
     * dont les corps étaient STRICTEMENT identiques : même `variantUrl(1)`,
     * même locator, même assertion « le picker est visible ». Aucun ne pilotait
     * la prop qu'il annonçait.
     *
     * Cinq exécutions de la même assertion ne valent pas cinq couvertures —
     * elles gonflent un compte de tests sans rien vérifier de plus, et leurs
     * noms font croire à une couverture qui n'existe pas. C'est plus nuisible
     * qu'un test manquant : un trou se voit, un faux plein non.
     *
     * ⚠️ LE TROU RÉEL SUBSISTE et n'est pas comblé ici : les props de la
     * variante Functional (hideCanvas, mode, sliders, inputs, swatches) ne sont
     * exercées par aucun test. Consigné, pas maquillé.
     */
    test('Functional — le picker se rend', async ({ page }) => {
        const sandbox = await openBench(page, VARIANT[1])
        const picker = sandbox.locator('.origam-color-picker').first()
        await expect(picker).toBeVisible({ timeout: 12000 })
    })

    test('Slot — title renders custom title content', async ({ page }) => {
        const sandbox = await openBench(page, VARIANT[5])
        await expect(sandbox.getByText('Pick a colour')).toBeVisible({ timeout: 12000 })
    })

    test('Slot — actions renders action buttons', async ({ page }) => {
        const sandbox = await openBench(page, VARIANT[7])
        await expect(sandbox.getByRole('button', { name: /apply/i })).toBeVisible({ timeout: 12000 })
    })

    test('Emit — update:modelValue variant renders picker', async ({ page }) => {
        const sandbox = await openBench(page, VARIANT[2])
        await expect(sandbox.locator('.origam-color-picker').first()).toBeVisible({ timeout: 12000 })
    })

    test('Playground variant — picker renders', async ({ page }) => {
        const sandbox = await openBench(page, VARIANT[8])
        const picker = sandbox.locator('.origam-color-picker').first()
        await expect(picker).toBeVisible({ timeout: 12000 })
        // picker mode class is present
        await expect(picker).toHaveClass(/origam-color-picker--/)
    })
})
