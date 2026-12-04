import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * #1280 — (1) le <input>/<textarea> natif garde le padding UA (1px 2px) : le texte
 * demarre 2 px apres le retrait du champ. (2) min-height de `.origam-field__input`
 * comptait une ligne de 1.5rem, sans egard pour `--origam-input---line-height`.
 * Mesure en navigateur reel (jsdom ne resout pas var()).
 *
 * Migrated from `e2e/field-input-inset.spec.ts` (#1727): the scene is Variant 0
 * of each story, reduced to its component + label (the assertions read the
 * native element's padding and the field's min-height only).
 */
const SCENES: Record<string, string> = {
    textfield: 'OrigamTextField',
    numberfield: 'OrigamNumberField',
    select: 'OrigamSelect',
    textarea: 'OrigamTextareaField'
}

for (const [name, componentName] of Object.entries(SCENES)) {
    for (const mode of ['light', 'dark']) {
        test(`${name} ${mode} — le texte natif n'a aucun padding propre`, async ({ page }) => {
            const sandbox = await openBench(page, instance(componentName, { label: 'Label' }))
            const native = sandbox.locator('.origam-field__input input, .origam-field__input textarea').first()
            await expect(native).toBeAttached({ timeout: 8000 })
            const pad = await native.evaluate((el, m) => {
                document.documentElement.setAttribute('data-mode', m)
                const s = getComputedStyle(el)
                return [s.paddingLeft, s.paddingRight]
            }, mode)
            expect(pad).toEqual(['0px', '0px'])
        })
    }
}

for (const dens of ['0px', '-8px']) {
    test(`min-height suit --origam-input---line-height (densite ${dens})`, async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamTextField', { label: 'Label' }))
        const box = sandbox.locator('.origam-field__input').first()
        await expect(box).toBeVisible({ timeout: 8000 })
        const r = await box.evaluate((el, d) => {
            el.style.setProperty('--origam-input---density', d)
            el.style.setProperty('--origam-input__control---height', '0px')
            el.style.setProperty('--origam-input---line-height', '3')
            const s = getComputedStyle(el)
            const fs = parseFloat(getComputedStyle(document.documentElement).fontSize)
            return { min: parseFloat(s.minHeight), pt: parseFloat(s.paddingTop), pb: parseFloat(s.paddingBottom), fs }
        }, dens)
        expect(r.min).toBeCloseTo(3 * r.fs + r.pt + r.pb, 1)
    })
}
