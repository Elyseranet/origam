import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { measure, setMode, type TMode } from './_support/contrast'

/**
 * #1758 — le rail non rempli du SliderField doit tenir 3:1 contre la page (WCAG 1.4.11).
 *
 * Mesure avant correctif (develop @ d10046530) : 1.14:1 en clair, 1.61:1 en sombre ; et
 * avec `color` pose le rail etait en plus passe a `opacity: 0.38` (1.05 / 1.16). Le rail
 * est mesure EFFECTIF : alpha et opacite composes sur la surface de page.
 */
const UI_MIN = 3

for (const mode of ['light', 'dark'] as TMode[]) {
    test(`#1758 — rail du SliderField >= ${UI_MIN}:1 contre la page, ${mode}, avec et sans couleur`, async ({ page }) => {
        await openBench(page, [
            instance('OrigamSliderField', { modelValue: 30 }, { id: 'plain' }),
            instance('OrigamSliderField', { modelValue: 30, color: 'primary' }, { id: 'colored' })
        ])
        await setMode(page, mode)

        const rails = await measure<number[]>(page, `(P) => [...document.querySelectorAll('.origam-slider-field-track__background')].map(e => P.cr(P.eff(e, 'backgroundColor'), P.surface))`)

        expect(rails, 'les deux rails doivent etre rendus').toHaveLength(2)
        for (const ratio of rails) expect(ratio).toBeGreaterThanOrEqual(UI_MIN)
    })
}
