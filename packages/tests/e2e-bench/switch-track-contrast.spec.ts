import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { measure, setMode, type TMode } from './_support/contrast'

/**
 * #925 / #1661 — `color` colore le RAIL du Switch a l'etat coche ; le pouce reste clair.
 *
 * Avant : le pouce prenait la teinte de l'intention sur un rail neutre (pouce contre rail
 * 1.14:1 en clair, 1.15:1 en sombre, WCAG 1.4.11) et `color` ne changeait pas le rail.
 * Exigences (3:1 non textuel) : rail contre la page ET pouce contre rail, coche + couleur.
 */
const UI_MIN = 3
const INTENTS = ['primary', 'success', 'warning', 'danger', 'info']

for (const mode of ['light', 'dark'] as TMode[]) {
    test(`#925 — Switch coche + color : rail colore, pouce clair, >= ${UI_MIN}:1, ${mode}`, async ({ page }) => {
        await openBench(page, [
            instance('OrigamSwitch', { modelValue: true, label: 'plain' }, { id: 'sw-plain' }),
            ...INTENTS.map(color => instance('OrigamSwitch', { modelValue: true, label: color, color }, { id: `sw-${color}` })),
            instance('OrigamSwitch', { modelValue: false, label: 'off', color: 'primary' }, { id: 'sw-off' })
        ])
        await setMode(page, mode)

        const rows = await measure<Array<{ trackVsPage: number, thumbVsTrack: number, track: string }>>(page, `(P) => [...document.querySelectorAll('.origam-switch')].map(s => {
            const tr = P.eff(s.querySelector('.origam-switch-track'), 'backgroundColor')
            const th = P.eff(s.querySelector('.origam-switch__thumb'), 'backgroundColor')
            return { track: tr.map(Math.round).join(','), trackVsPage: P.cr(tr, P.surface), thumbVsTrack: P.cr(th, tr) }
        })`)

        expect(rows).toHaveLength(INTENTS.length + 2)
        for (const row of rows) {
            expect(row.trackVsPage).toBeGreaterThanOrEqual(UI_MIN)
            expect(row.thumbVsTrack).toBeGreaterThanOrEqual(UI_MIN)
        }

        // `color` change le rail : chaque intention coche peint un rail DIFFERENT du rail neutre.
        const [plain, ...colored] = rows.slice(0, INTENTS.length + 1)
        for (const row of colored) expect(row.track, 'rail colore par l\'intention').not.toBe(plain.track)
        // decoche : rail neutre, la couleur ne s'applique qu'a l'etat coche
        expect(rows[rows.length - 1].track).toBe(plain.track)
    })
}
