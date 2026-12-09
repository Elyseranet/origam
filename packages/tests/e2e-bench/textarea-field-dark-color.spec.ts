import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { setMode } from './_support/contrast'

/**
 * #1150 — le <textarea> doit suivre la couleur du champ (clair ET sombre),
 * comme l'<input> de OrigamTextField. Le mode est pose par l'hote du banc
 * (`setMode`), jamais par un composant (#1868).
 */
// scene = Variant 2 (Functional) of `OrigamTextareaField.story.vue`
const SCENE = instance('OrigamTextareaField', { label: 'Label', rows: 3 })

const lum = (c: number[]) => {
    const f = (v: number) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 }
    return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2])
}
const rgb = (s: string) => (s.match(/[\d.]+/g) ?? []).map(Number)
const contrast = (a: number[], b: number[]) => {
    const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x)
    return (hi + 0.05) / (lo + 0.05)
}

for (const mode of ['dark', 'light'] as const) {
    test(`#1150 textarea text contrast >= 4.5 (${mode})`, async ({ page }) => {
        const sb = await openBench(page, SCENE)
        const ta = sb.locator('.origam-textarea-field textarea').first()
        await expect(ta).toBeAttached({ timeout: 15000 })
        // #1868: no component writes <html> any more; the host sets the mode (shared helper).
        await setMode(page, mode)
        const m = await ta.evaluate((el) => {
            let bg = 'rgb(255, 255, 255)'
            let n: Element | null = el
            while (n) {
                const b = getComputedStyle(n).backgroundColor
                if (b !== 'rgba(0, 0, 0, 0)' && b !== 'transparent') { bg = b; break }
                n = n.parentElement
            }
            return { color: getComputedStyle(el).color, bg, mode: document.documentElement.getAttribute('data-mode'), theme: document.documentElement.getAttribute('data-theme'), href: location.href }
        })
        console.log(JSON.stringify(m))
        expect(m.mode).toBe(mode)
        expect(m.theme).toBe(mode)
        expect(contrast(rgb(m.color), rgb(m.bg))).toBeGreaterThanOrEqual(4.5)
    })
}
