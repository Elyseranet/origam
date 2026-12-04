import { describe, expect, it } from 'vitest'
import type { IWhyStrengthView } from '../../../marketing/src/interfaces/why-origam.interface'
import { strengthToTile } from '../../../marketing/src/utils/why-strength-tile.util'

const view = (shape: IWhyStrengthView['shape']): IWhyStrengthView => ({
    id: 'x',
    eyebrow: 'Eyebrow',
    title: 'Title',
    description: 'Text',
    shape,
    pastel: 'lavande',
    highlight: false,
    plate: null
})

describe('strengthToTile', () => {
    it('reprend le texte et la teinte, sans lien ni tag', () => {
        const tile = strengthToTile(view('small'))
        expect(tile).toMatchObject({ name: 'Title', categoryLabel: 'Eyebrow', description: 'Text', pastel: 'lavande', to: '', tags: [] })
    })

    it('traduit le format en étendues de la mosaïque', () => {
        expect([strengthToTile(view('small')).cols, strengthToTile(view('small')).rows]).toEqual([1, 1])
        expect([strengthToTile(view('wide')).cols, strengthToTile(view('wide')).rows]).toEqual([2, 1])
        expect([strengthToTile(view('tall')).cols, strengthToTile(view('tall')).rows]).toEqual([1, 2])
    })
})
