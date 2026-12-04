import { expect, test } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * OrigamColorPickerSwatches — le clic et la coche, en vrai navigateur.
 *
 * POURQUOI CE FICHIER EXISTE (#401)
 * ----------------------------------
 * La coche de sélection ne s'est JAMAIS affichée : le template comparait
 * `colorHsv` à la FONCTION `hsva` au lieu de `hsva(color)`. Le défaut a
 * vécu jusqu'en production parce qu'AUCUN test — ni unitaire ni e2e — ne
 * cliquait sur une nuance ni ne regardait la coche. `color-picker.spec.ts`
 * se contente d'asserter que le picker « se rend ».
 *
 * Ces tests cliquent et mesurent le changement d'état. Ils échouent sur le
 * code d'avant #401, et sur toute régression du même genre.
 *
 * Migre de Histoire vers le banc (#1727). Variants (0-based) :
 *   0 → Design
 *   1 → Functional
 *   2 → Events - update:colorHsv
 *   3 → Default (playground)
 */

// Both Variants are the `test:ColorPickerSwatchesSeeded` fixture (#1727, G3): the seed carries `a: undefined`, which a JSON scene drops.
const SCENE = instance('test:ColorPickerSwatchesSeeded', { maxHeight: 150, disabled: false })

const SWATCH = '.origam-color-picker-swatches__color'
const TICK = `${SWATCH} .origam-icon`

test.describe('OrigamColorPickerSwatches', () => {
    test.setTimeout(45000)

    test('la coche marque la nuance active au chargement', async ({ page }) => {
        const sandbox = await openBench(page, SCENE)
        await expect(sandbox.locator(SWATCH).first()).toBeVisible({ timeout: 12000 })

        // La story amorce `colorHsv` sur la HSVA de #2196F3 — exactement une
        // nuance de la grille, donc exactement une coche.
        await expect(sandbox.locator(TICK)).toHaveCount(1, { timeout: 12000 })
    })

    test('cliquer une autre nuance déplace la coche', async ({ page }) => {
        const sandbox = await openBench(page, SCENE)
        const swatches = sandbox.locator(SWATCH)
        await expect(swatches.first()).toBeVisible({ timeout: 12000 })

        // Nuance 0 = #F44336, non sélectionnée au départ.
        await expect(swatches.nth(0)).toHaveAttribute('aria-pressed', 'false', { timeout: 12000 })

        await swatches.nth(0).click()

        await expect(swatches.nth(0)).toHaveAttribute('aria-pressed', 'true', { timeout: 12000 })
        await expect(sandbox.locator(TICK)).toHaveCount(1, { timeout: 12000 })
        await expect(swatches.nth(0).locator('.origam-icon')).toBeVisible({ timeout: 12000 })
    })

    test('chaque nuance est un bouton natif, atteignable et activable au clavier', async ({ page }) => {
        const sandbox = await openBench(page, SCENE)
        const first = sandbox.locator(SWATCH).first()
        await expect(first).toBeVisible({ timeout: 12000 })

        // Un <div @click> n'a ni ce rôle, ni de nom accessible, ni de focus.
        await expect(first).toHaveAttribute('type', 'button')
        await expect(first).toHaveAttribute('aria-label', /.+/)

        await first.focus()
        await expect(first).toBeFocused({ timeout: 12000 })

        await first.press('Enter')
        await expect(first).toHaveAttribute('aria-pressed', 'true', { timeout: 12000 })
    })

    test('disabled — chaque nuance porte l\'attribut natif disabled', async ({ page }) => {
        const sandbox = await openBench(page, SCENE)
        const swatches = sandbox.locator(SWATCH)
        await expect(swatches.first()).toBeVisible({ timeout: 12000 })

        // La variante Functional démarre à disabled=false.
        await expect(swatches.first()).toBeEnabled({ timeout: 12000 })

        // le controle Histoire « Disabled » = une prop changee sur l'instance MONTEE
        await setProps(page, 'test:ColorPickerSwatchesSeeded', { disabled: true })

        await expect(swatches.first()).toBeDisabled({ timeout: 12000 })
    })
})
