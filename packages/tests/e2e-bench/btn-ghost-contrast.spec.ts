import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { measure, setMode, type TMode } from './_support/contrast'

/**
 * #1758 — le texte du Btn `ghost` doit tenir 4.5:1 sur son PROPRE voile (WCAG 1.4.3).
 *
 * Le fond du ghost est `color-mix(in srgb, currentColor 12%, transparent)` : le voile prend la
 * teinte du texte, donc plus le voile est dense, plus le contraste s'effondre. Mesure avant
 * correctif, intention `primary` en clair : 4.46:1 (le ticket relevait 4.48).
 * Mesure au repos ; l'etat survol (voile plus dense) n'est pas couvert ici.
 */
const AA_TEXT = 4.5
const INTENTS = ['primary', 'secondary', 'success', 'warning', 'danger', 'info', 'neutral']

for (const mode of ['light', 'dark'] as TMode[]) {
    test(`#1758 — texte du Btn ghost >= ${AA_TEXT}:1 sur son voile, ${mode}, 7 intentions`, async ({ page }) => {
        await openBench(page, INTENTS.map(color => instance('OrigamBtn', { variant: 'ghost', text: 'Ghost', color }, { id: `ghost-${color}` })))
        await setMode(page, mode)

        const rows = await measure<Array<{ ratio: number }>>(page, `(P) => [...document.querySelectorAll('.origam-btn')].map(b => ({ ratio: P.cr(P.rgba(getComputedStyle(b).color).slice(0, 3), P.eff(b, 'backgroundColor')) }))`)

        expect(rows, 'une mesure par intention').toHaveLength(INTENTS.length)
        rows.forEach((row, i) => expect(row.ratio, INTENTS[i]).toBeGreaterThanOrEqual(AA_TEXT))
    })
}
