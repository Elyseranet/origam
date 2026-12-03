/**
 * catalog-definition.util.spec.ts — faits étiquetés de la fiche d'identité (§5.2-A),
 * lus uniquement dans les données. `t` / `tn` simulés renvoient le repli.
 */
import { describe, expect, it } from 'vitest'

import { catalogDefinitionFacts } from '~/utils/catalog-definition.util'

const t = (_key: string, fallback?: string) => fallback ?? ''
const tn = (_key: string, count: number, fallback: { one: string, other: string }, named: Record<string, string | number> = {}) =>
    Object.entries({ ...named, count }).reduce((text, [k, v]) => text.replaceAll(`{${ k }}`, String(v)), count === 1 ? fallback.one : fallback.other)

const pairs = (facts: ReturnType<typeof catalogDefinitionFacts>) => facts.map(f => [f.label, f.value])

describe('catalogDefinitionFacts', () => {
    it('enum : nature, valeurs, références, sous-chemin d\'import', () => {
        const facts = catalogDefinitionFacts('enum', { values: [1, 2, 3], usedBy: [1], importStatement: "import { A } from 'origam/enums'" }, t, tn)

        expect(pairs(facts)).toEqual([['Kind', 'Enum'], ['Values', '3 values'], ['Used by', '1 reference'], ['Import', 'origam/enums']])
        expect(facts.at(-1)?.code).toBe(true)
    })

    it('type sans valeurs : pas de fait « Valeurs » ; sans import : pas de fait « Import »', () => {
        expect(pairs(catalogDefinitionFacts('type', {}, t, tn))).toEqual([['Kind', 'Type'], ['Used by', '0 references']])
    })

    it('interface : propriétés propres et parents', () => {
        const facts = catalogDefinitionFacts('interface', { props: [1, 2], extends: ['IColorProps', 'ISizeProps'] }, t, tn)

        expect(pairs(facts)).toEqual([['Kind', 'Interface'], ['Properties', '2 own properties'], ['Extends', '2 interfaces'], ['Used by', '0 references']])
    })

    it('constante : une seule entrée au singulier', () => {
        expect(pairs(catalogDefinitionFacts('const', { values: [1] }, t, tn))[1]).toEqual(['Values', '1 value'])
    })
})
