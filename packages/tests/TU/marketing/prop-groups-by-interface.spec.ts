// #1632 — les props d'une fiche composant sont rangées par interface déclarante, propres d'abord.
import { describe, expect, it } from 'vitest'

import type { IReferenceRow } from '~/interfaces/reference-row.interface'
import { groupPropRowsByInterface } from '~/utils/reference-row.util'

const row = (label: string, declaredIn?: string): IReferenceRow => ({ label, descriptionFallback: '', declaredIn })

describe('groupPropRowsByInterface', () => {
    it('garde l\'ordre d\'apparition : l\'interface propre d\'abord, puis chaque interface héritée', () => {
        const groups = groupPropRowsByInterface([
            row('flat', 'IBtnProps'), row('size', 'IBtnProps'), row('border', 'IBorderProps'),
            row('height', 'IDimensionProps'), row('borderColor', 'IBorderProps'),
        ])

        expect(groups.map(g => g.interfaceName)).toEqual(['IBtnProps', 'IBorderProps', 'IDimensionProps'])
        expect(groups[1].rows.map(r => r.label)).toEqual(['border', 'borderColor'])
    })

    it('rejette en dernier les props sans origine connue', () => {
        const groups = groupPropRowsByInterface([row('a'), row('b', 'IBtnProps')])

        expect(groups.map(g => g.interfaceName)).toEqual(['IBtnProps', ''])
    })

    it('ne renvoie aucun groupe sans prop', () => {
        expect(groupPropRowsByInterface([])).toEqual([])
    })
})
