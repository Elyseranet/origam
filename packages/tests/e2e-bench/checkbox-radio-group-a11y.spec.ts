import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import type { IPlaygroundInstance } from '../../playground/src/interfaces/Scene/playground-instance.interface'

/**
 * #814 — `OrigamCheckboxGroup` / `OrigamRadioGroup` : le groupe est nomme, et
 * plus aucun id n'est porte deux fois.
 *
 * ## Ce qui etait MESURE AVANT le correctif (Chromium, Histoire construit)
 *
 * ```
 * CheckboxGroup « Default »      <label id="checkbox-group-v-2">  +  <div role=group id="checkbox-group-v-2">
 *                                ids DUPLIQUES : [["checkbox-group-v-2", 2]]
 *                                aria-labelledby -> label   (premier dans l'ordre du document)
 *                                arbre ARIA : group "Notifications"          <- deja correct
 * CheckboxGroup « Slots - Label » aucun aria-labelledby
 *                                arbre ARIA : - group:                       <- groupe SANS NOM
 * RadioGroup    « Slots - Label » idem : - group:                            <- groupe SANS NOM
 * ```
 *
 * ⛔ Le releve d'origine annoncait TROIS porteurs du meme id — racine,
 * `<origam-label>`, `<origam-selection-control-group>`. Mesure : il y en avait
 * DEUX. La racine porte `origam-input-v-3`, c'est-a-dire le `styleId` de
 * l'`<origam-input>`, jamais l'id du consommateur (#790). Un releve a la
 * lecture seule s'est trompe d'un tiers, exactement comme sur #790 ou trois
 * entrees sur cinq etaient fausses.
 *
 * ⛔ L'auto-reference annoncee est REELLE mais n'est PAS atteignable depuis une
 * variante de story : il faut la prop `label` ET le slot `#label` surcharge en
 * meme temps. Ce cas est couvert par le spec jsdom
 * `TU/components/Checkbox/checkbox-radio-group-labelling.spec.ts`, qui mesure
 * la resolution de l'id — pas par ce fichier.
 *
 * ## Temoin positif — OBLIGATOIRE
 *
 * `group "Notifications"` et `group "Custom-rendered options"` fonctionnaient
 * DEJA avant ce changement et doivent continuer. Ils sont lus ici par le meme
 * moteur, dans la meme page, que les deux groupes qui n'avaient pas de nom.
 * Sans ce temoin, « le groupe n'a pas de nom » et « ma sonde ne lit rien »
 * seraient indiscernables.
 *
 * ## ⛔ La porte a11y ne dit rien ici
 *
 * Elle ne balaye que 36 stories sur 218. `OrigamCheckboxGroup` et
 * `OrigamRadioGroup` sont TOUS DEUX dans `UNSWEPT_STORIES` — verifie, pas
 * suppose. Son vert ne prouvait donc rien sur ces deux composants, d'ou cette
 * mesure directe.
 *
 * ## NON mesure ici
 *
 * Le rendu par un lecteur d'ecran reel (« annonce » reste une deduction de
 * l'arbre ARIA tant que rien n'est enregistre) · le comportement en
 * `readonly` / `disabled` · le nombre de consommateurs.
 */

const CB_ITEMS = [
    { label: 'Email', value: 'email' },
    { label: 'SMS', value: 'sms' },
    { label: 'Push', value: 'push' }
]
const RG_ITEMS = [
    { value: 'alpha', label: 'Alpha' },
    { value: 'bravo', label: 'Bravo' },
    { value: 'charlie', label: 'Charlie' }
]

/**
 * Scenes (#1727) = the four Histoire Variants this spec used to open by index.
 * Fidelity notes: the `#label` slots are plain TEXT (the assertions read the
 * accessible name, which is the same text); RadioGroup « Slots - Item »
 * renders three `origam-radio` children WITHOUT the story's
 * `aria-describedby="id"` (that scoped `id` is not reachable from a scene, and
 * neither assertion reads it).
 */
const SCENES: Record<string, IPlaygroundInstance> = {
    'OrigamCheckboxGroup#6': instance('OrigamCheckboxGroup', { modelValue: ['email'], label: 'Notifications', items: CB_ITEMS, multiple: true }),
    'OrigamCheckboxGroup#5': instance('OrigamCheckboxGroup', { items: CB_ITEMS, modelValue: ['sms'] }, { slotTexts: { label: 'Un label entierement custom' } }),
    'OrigamRadioGroup#6': instance('OrigamRadioGroup', { label: 'Custom-rendered options', items: RG_ITEMS }, {
        children: { item: [
            instance('OrigamRadio', { value: 'alpha', label: 'Alpha (slot)' }, { id: 'alpha' }),
            instance('OrigamRadio', { value: 'bravo', label: 'Bravo (slot)' }, { id: 'bravo' }),
            instance('OrigamRadio', { value: 'charlie', label: 'Charlie (slot)' }, { id: 'charlie' })
        ] }
    }),
    'OrigamRadioGroup#5': instance('OrigamRadioGroup', { items: RG_ITEMS, required: true }, { slotTexts: { label: 'Custom label *' } })
}

/** Variante 6 = « Default » (prop `label`) · variante 5 = « Slots - Label ». */
const V_DEFAULT = 6
const V_SLOT_LABEL = 5

const CASES = [
    { cmp: 'OrigamCheckboxGroup', idx: V_DEFAULT, name: 'Notifications', witness: 'Email', role: 'checkbox' },
    { cmp: 'OrigamCheckboxGroup', idx: V_SLOT_LABEL, name: 'Un label entierement custom', witness: 'Email', role: 'checkbox' },
    { cmp: 'OrigamRadioGroup', idx: V_DEFAULT, name: 'Custom-rendered options', witness: 'Alpha (slot)', role: 'radio' },
    { cmp: 'OrigamRadioGroup', idx: V_SLOT_LABEL, name: 'Custom label *', witness: 'Alpha', role: 'radio' }
] as const

test.describe('#814 — nommage des groupes de selection', () => {
    test.setTimeout(45000)

    for (const c of CASES) {
        test(`${c.cmp} #${c.idx} — le groupe porte le nom « ${c.name} »`, async ({ page }) => {
            const frame = await openBench(page, SCENES[`${c.cmp}#${c.idx}`])
            const group = frame.locator('[role="group"]').first()
            await expect(group).toBeVisible({ timeout: 30000 })

            // --- TEMOIN POSITIF ------------------------------------------------
            // Le nom propre de chaque controle resolvait deja avant ce changement
            // et resout toujours. Si cette assertion tombe en meme temps que
            // celle du groupe, c'est le lecteur qui est casse, pas le produit.
            await expect(frame.getByRole(c.role, { name: c.witness }).first())
                .toHaveAccessibleName(c.witness)

            // --- CE QUE CE COMMIT CORRIGE --------------------------------------
            await expect(group).toHaveAccessibleName(c.name)
        })

        test(`${c.cmp} #${c.idx} — aucun id porte deux fois`, async ({ page }) => {
            const frame = await openBench(page, SCENES[`${c.cmp}#${c.idx}`])
            const group = frame.locator('[role="group"]').first()
            await expect(group).toBeVisible({ timeout: 30000 })

            // Mesure restreinte a la racine du composant : le chrome du banc
            // duplique `origam-app-v-0` pour ses propres raisons, hors perimetre.
            const dupes = await frame.locator('.origam-input').first().evaluate((root: HTMLElement) => {
                const counts: Record<string, number> = {}
                for (const el of [root, ...root.querySelectorAll('[id]')]) {
                    if (el.id) counts[el.id] = (counts[el.id] ?? 0) + 1
                }

                return Object.entries(counts).filter(([, n]) => n > 1)
            })

            expect(dupes).toEqual([])
        })
    }
})
