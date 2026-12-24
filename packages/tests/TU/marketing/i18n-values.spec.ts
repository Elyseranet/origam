import { describe, expect, it } from 'vitest'

import { findAnglicisms, findIdenticalValues } from '../../../marketing/scripts/i18n-values.mjs'

describe('i18n check: FR values left in English (#319)', () => {
    it('reports an identical value, not a cognate or a technical one', () => {
        const en = { a: 'Modifiers', b: 'Signature', c: '{count} props', d: 'QrCode', e: 'brand-a.json', f: 'Save' }
        const fr = { ...en, f: 'Enregistrer' }

        expect(findIdenticalValues(en, fr)).toEqual([{ key: 'a', value: 'Modifiers' }])
    })

    it('reports an English word embedded in a French sentence', () => {
        const hits = findAnglicisms({ a: 'Modifiers à suffixe point qui modifient', b: 'La preview change.' })

        expect(hits.map(h => [h.key, h.words])).toEqual([['a', ['modifiers']], ['b', ['preview']]])
    })

    it('ignores French words, code, identifiers and product names', () => {
        expect(findAnglicisms({
            a: 'Cliquez pour modifier les arguments',
            b: 'Zone <code>preview</code> du `settings`, classe grid-preview et {preview}',
            c: 'Ouvrir le Theme Builder',
            d: 'Affiché lorsque la prop loading est définie'
        })).toEqual([])
    })
})
