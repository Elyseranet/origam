import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { measure, setMode, type TMode } from './_support/contrast'

/**
 * #970 — OrigamField peint un anneau de focus PAR DEFAUT (WCAG 2.4.7).
 *
 * Avant correctif, `--origam-field---focus-ring-width: 0px` et `-color: rgba(0,0,0,0)` dans les
 * trois blocs : aucun indicateur, et `outline: none` sur l'<input> interne retire le natif.
 * Le test verifie la PRESENCE (largeur > 0, couleur opaque) puis le contraste >= 3:1 contre
 * la page (1.4.11), au clavier (vrais Tab, jamais `.focus()`), sur les 5 variantes.
 */
const UI_MIN = 3
const VARIANTS = ['underlined', 'filled', 'solo', 'outlined', 'plain']

for (const mode of ['light', 'dark'] as TMode[]) {
    for (const variant of VARIANTS) {
        test(`#970 — anneau de focus visible par defaut, ${variant}, ${mode}`, async ({ page }) => {
            await openBench(page, instance('OrigamTextField', { label: variant, variant, modelValue: '' }))
            await setMode(page, mode)

            await page.keyboard.press('Tab')
            await page.waitForTimeout(450)

            const ring = await measure<{ focused: boolean, width: number, alpha: number, ratio: number }>(page, `(P) => {
                const f = document.querySelector('.origam-field')
                const cs = getComputedStyle(f)
                const c = P.rgba(cs.outlineColor)
                return { focused: f.classList.contains('origam-field--focused'), width: parseFloat(cs.outlineWidth), alpha: c[3], ratio: P.cr(c.slice(0, 3), P.surface) }
            }`)

            expect(ring.focused, 'le champ doit etre focalise au clavier').toBe(true)
            expect(ring.width, 'largeur de l\'anneau').toBeGreaterThan(0)
            expect(ring.alpha, 'l\'anneau ne doit pas etre transparent').toBe(1)
            expect(ring.ratio).toBeGreaterThanOrEqual(UI_MIN)
        })
    }
}
