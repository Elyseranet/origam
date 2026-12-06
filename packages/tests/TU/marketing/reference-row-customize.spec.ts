/**
 * reference-row-customize.spec.ts — §4.4 et §4.5 + §4.6 de la fiche composant :
 * la nature d'un membre exposé et la fusion « Personnaliser » se lisent dans les
 * données de la base, pas dans le rendu.
 */
import { describe, expect, it } from 'vitest'

import { CUSTOMIZE_PREVIEW, EXPOSED_KIND } from '~/enums/reference-row.enum'
import type { IReferenceRow } from '~/interfaces/reference-row.interface'
import { customizeRows, exposedView } from '~/utils/reference-row.util'

const row = (label: string, value: string, description = ''): IReferenceRow => ({ label, value, descriptionFallback: description })

describe('exposedView', () => {
    it('lit une méthode générique : paramètres sans types, retour séparé', () => {
        expect(exposedView('<T extends object>(props: T, exclude?: string[]) => Partial<T>')).toEqual({
            kind: EXPOSED_KIND.METHOD,
            params: 'props, exclude?',
            returns: 'Partial<T>'
        })
    })

    it('ne coupe pas un paramètre fonction à sa flèche', () => {
        expect(exposedView('(cb: (e: Event) => void, once?: boolean) => void')).toMatchObject({ params: 'cb, once?', returns: 'void' })
    })

    it('une méthode sans paramètre a une liste vide', () => {
        expect(exposedView('() => void')).toEqual({ kind: EXPOSED_KIND.METHOD, params: '', returns: 'void' })
    })

    it('distingue un état réactif d’une valeur', () => {
        expect(exposedView('Ref<boolean>').kind).toBe(EXPOSED_KIND.REACTIVE)
        expect(exposedView('string').kind).toBe(EXPOSED_KIND.VALUE)
        expect(exposedView(undefined)).toEqual({ kind: EXPOSED_KIND.VALUE, params: '', returns: '' })
    })
})

describe('customizeRows', () => {
    it('titre un jeton par son chemin et laisse le littéral au défaut', () => {
        const rows = customizeRows([
            row('--origam-btn---background-color', '{color.action.secondary.bg}', 'Fond.'),
            row('--origam-btn---height', '36px', 'Hauteur.')
        ], [])

        expect(rows[0]).toMatchObject({ title: 'color.action.secondary.bg', literal: '', preview: CUSTOMIZE_PREVIEW.COLOR, cssVar: '--origam-btn---background-color' })
        expect(rows[1]).toMatchObject({ title: 'btn.height', literal: '36px', preview: CUSTOMIZE_PREVIEW.NONE })
    })

    it('reprend la description du jeton quand la variable n’en a pas, sans doublon', () => {
        const rows = customizeRows(
            [row('--origam-btn---border-radius', '{radius.sm}')],
            [row('--origam-btn---border-radius', 'var(--origam-radius---sm)', 'Coins.'), row('--origam-btn---box-shadow', 'none', 'Ombre.')]
        )

        expect(rows).toHaveLength(2)
        expect(rows[0]).toMatchObject({ descriptionFallback: 'Coins.', preview: CUSTOMIZE_PREVIEW.RADIUS })
        expect(rows[1]).toMatchObject({ cssVar: '--origam-btn---box-shadow', preview: CUSTOMIZE_PREVIEW.SHADOW })
    })
})
