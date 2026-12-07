/**
 * #1772 — `composableOfFile` : un `*.composable.ts` qui n'exporte aucun `use…` reste une fiche du catalogue.
 * `passwordStrength.composable.ts` exporte `computeStrength` : sans repli, la fiche curee `use-password-strength`
 * n'obtenait jamais de `source_file`.
 */
import { describe, expect, it } from 'vitest'

import { composableOfFile } from '../../../marketing/scripts/extract.mjs'

const file = (name: string) => `/repo/packages/ds/src/composables/X/${name}.composable.ts`
const fn = (name: string) => ({ name, slug: 'ignored', sourceFile: 'x' })

describe('composableOfFile (#1772)', () => {
    it('prefere le use… nomme d apres le fichier', () => {
        const out = composableOfFile(file('aspect'), [fn('useOther'), fn('useAspect')])
        expect(out).toMatchObject({ name: 'useAspect', slug: 'use-aspect' })
    })

    it('sinon le premier use… du fichier, le slug vient du fichier', () => {
        expect(composableOfFile(file('filters'), [fn('createThing'), fn('useFilter')])).toMatchObject({ name: 'useFilter', slug: 'use-filters' })
    })

    it('sans aucun use…, un fichier liste est represente par son premier export', () => {
        expect(composableOfFile('/repo/packages/ds/src/composables/PasswordField/passwordStrength.composable.ts', [fn('computeStrength'), fn('helper')]))
            .toMatchObject({ name: 'computeStrength', slug: 'use-password-strength' })
    })

    it('sans aucun use…, un fichier NON liste ne produit rien (les helpers restent hors catalogue)', () => {
        expect(composableOfFile(file('iconsFull'), [fn('createIcons')])).toBeNull()
    })

    it('un fichier sans export de fonction ne produit rien', () => {
        expect(composableOfFile(file('empty'), [])).toBeNull()
    })

    it('un fichier deja prefixe use- ne double pas le prefixe', () => {
        expect(composableOfFile(file('use-audio-player'), [fn('useAudioPlayer')])).toMatchObject({ slug: 'use-audio-player' })
    })
})
