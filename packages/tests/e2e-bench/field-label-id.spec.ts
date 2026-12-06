import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import type { IPlaygroundInstance } from '../../playground/src/interfaces/Scene/playground-instance.interface'

/**
 * SPEC — OrigamField : le label ne reprend pas l'`id` de l'input (#1149)
 *
 * `OrigamField` recopiait la prop `id` sur ses deux `<origam-label>` (statique +
 * flottant) via `filterProps` : trois elements partageaient le meme `id`, et
 * `label[for]` pointait vers le premier dans l'ordre du DOM — un label, pas l'input.
 * Verifie sur plusieurs familles de champs (tous passent par OrigamField), DOM + axe.
 */

// Variant 0 of each story (#1727); `Field` is the `test:FieldNativeInput` fixture (scoped input slot).
const FIELDS: Array<[string, IPlaygroundInstance]> = [
    ['Field', instance('test:FieldNativeInput', { label: 'Field label', color: 'primary' })],
    ['TextField', instance('OrigamTextField', { label: 'Label', color: 'primary' })],
    ['TextareaField', instance('OrigamTextareaField', { label: 'Label', color: 'primary' })],
    ['Select', instance('OrigamSelect', { label: 'Select', color: 'primary' })],
    ['NumberField', instance('OrigamNumberField', { label: 'Quantity', color: 'primary' })],
    ['PasswordField', instance('OrigamPasswordField', { label: 'Password', color: 'primary', variant: 'outlined' })]
]

for (const [name, scene] of FIELDS) {
    test.describe(`${name} — ids uniques (#1149)`, () => {
        test.setTimeout(60000)

        test('[rouge avant] aucun id duplique, label[for] pointe sur le controle', async ({ page }) => {
            const sb = await openBench(page, scene)
            await expect(sb.locator('label.origam-field__label').first()).toBeAttached({ timeout: 15000 })

            const r = await sb.locator('body').evaluate(() => {
                const counts: Record<string, number> = {}
                document.querySelectorAll('[id]').forEach((e) => { counts[e.id] = (counts[e.id] ?? 0) + 1 })
                const dups = Object.entries(counts).filter(([, n]) => n > 1).map(([id]) => id)
                const labels = [...document.querySelectorAll('label.origam-field__label[for]')]
                const badFor = labels.filter((l) => {
                    const t = document.getElementById(l.getAttribute('for') as string)
                    return !t || t.tagName === 'LABEL'
                }).length
                return { dups, labels: labels.length, badFor }
            })
            expect(r.labels).toBeGreaterThan(0)
            expect(r.dups).toEqual([])
            expect(r.badFor).toBe(0)
        })
    })
}

test('axe duplicate-id : zero violation sur TextField', async ({ page }) => {
    test.setTimeout(60000)
    const sb = await openBench(page, FIELDS[1][1])
    await expect(sb.locator('label.origam-field__label').first()).toBeAttached({ timeout: 15000 })
    const res = await new AxeBuilder({ page }).withRules(['duplicate-id', 'duplicate-id-aria']).analyze()
    const nodes = res.violations.flatMap((v) => v.nodes.map((n) => `${v.id} ${n.html}`))
    expect(nodes).toEqual([])
})
