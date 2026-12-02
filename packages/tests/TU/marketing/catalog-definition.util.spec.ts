/**
 * catalog-definition.util.spec.ts — phrase « ce que c'est » des fiches (§5.2-A),
 * composée uniquement depuis les données. `t` / `tn` simulés renvoient le repli.
 */
import { describe, expect, it } from 'vitest'

import { catalogDefinitionSummary } from '~/utils/catalog-definition.util'

const t = (_key: string, fallback?: string) => fallback ?? ''
const tn = (_key: string, count: number, fallback: { one: string, other: string }, named: Record<string, string | number> = {}) =>
    Object.entries({ ...named, count }).reduce((text, [k, v]) => text.replaceAll(`{${ k }}`, String(v)), count === 1 ? fallback.one : fallback.other)

describe('catalogDefinitionSummary', () => {
    it('type union : nombre de valeurs + références', () => {
        expect(catalogDefinitionSummary('type', { name: 'TColor', values: [1, 2, 3], usedBy: [1] }, t, tn))
            .toBe('TColor is a union type: it accepts one of 3 values, listed below. 1 reference in the library uses it.')
    })

    it('type sans valeurs : alias', () => {
        expect(catalogDefinitionSummary('type', { name: 'TFoo' }, t, tn)).toBe('TFoo is a type alias.')
    })

    it('interface : propriétés propres et parents', () => {
        expect(catalogDefinitionSummary('interface', { name: 'IBtnProps', props: [1, 2], extends: ['IColorProps', 'ISizeProps'] }, t, tn))
            .toBe('IBtnProps is an interface with 2 properties of its own. It extends IColorProps, ISizeProps.')
    })

    it('enum et constante', () => {
        expect(catalogDefinitionSummary('enum', { name: 'ALIGN', values: [1] }, t, tn)).toBe('ALIGN is an enum with 1 member.')
        expect(catalogDefinitionSummary('const', { name: 'MAX', usedBy: [1, 2] }, t, tn)).toBe('MAX is a constant. 2 references in the library use it.')
    })
})
