/**
 * catalog-tile.util.spec.ts — taille des tuiles de la mosaïque et dédoublonnage de `used_by` (#1680).
 */
import { describe, expect, it } from 'vitest'

import { apiTileSize, componentTileSize, countDistinctComponents, distinctComponents } from '../../../marketing/src/utils/catalog-tile.util'
import { buildEntryExtras, componentCapabilities } from '../../../marketing/src/utils/catalog-entry-extras.util'

describe('componentTileSize (cartes v4)', () => {
    const size = (familyCount: number, previewVariantCount: number, hasWatercolor = true) => componentTileSize({ familyCount, previewVariantCount, hasWatercolor })

    it('carré 1 × 1 sans famille ni variante', () => {
        expect(size(0, 0)).toEqual({ tileCols: 1, tileRows: 1, highlight: false })
    })

    it('un seul sous-composant sans variante reste carré', () => {
        expect(size(1, 0)).toEqual({ tileCols: 1, tileRows: 1, highlight: false })
    })

    it('2 sous-composants et une aquarelle : horizontal 2 × 1', () => {
        expect(size(2, 0)).toEqual({ tileCols: 2, tileRows: 1, highlight: false })
    })

    it('une variante, sans famille : vertical 1 × 2', () => {
        expect(size(0, 1)).toEqual({ tileCols: 1, tileRows: 2, highlight: false })
    })

    it('un seul sous-composant avec variantes : vertical (la famille ne fait pas l\'horizontal)', () => {
        expect(size(1, 3)).toEqual({ tileCols: 1, tileRows: 2, highlight: false })
    })

    it('famille ET variantes : horizontal mis en avant, jamais 2 × 2', () => {
        expect(size(24, 6)).toEqual({ tileCols: 2, tileRows: 1, highlight: true })
    })

    it('sans aquarelle : carré quoi qu\'il y ait à montrer', () => {
        expect(size(24, 6, false)).toEqual({ tileCols: 1, tileRows: 1, highlight: false })
        expect(size(0, 4, false)).toEqual({ tileCols: 1, tileRows: 1, highlight: false })
    })
})

describe('apiTileSize', () => {
    it.each([
        [0, 1],
        [2, 1],
        [3, 2],
        [40, 2]
    ])('%i composants → %i colonne(s), toujours 1 rangée, jamais mis en avant', (usedByComponentCount, tileCols) => {
        expect(apiTileSize({ usedByComponentCount })).toEqual({ tileCols, tileRows: 1, highlight: false })
    })
})

describe('countDistinctComponents', () => {
    const col = { to_kind: 'component', to_slug: 'col', to_name: 'Col' }

    it('TCols : « Col » listé 6 fois compte pour 1', () => {
        expect(countDistinctComponents(Array.from({ length: 6 }, () => col))).toBe(1)
    })

    it('compte les composants différents', () => {
        expect(countDistinctComponents([
            col,
            { to_kind: 'component', to_slug: 'btn', to_name: 'Btn' },
            { to_kind: 'component', to_slug: 'btn', to_name: 'Btn' }
        ])).toBe(2)
    })

    it('écarte les composables', () => {
        expect(countDistinctComponents([{ to_kind: 'composable', to_slug: 'use-anchor', to_name: 'useAnchor' }])).toBe(0)
    })

    it('constantes (sans to_kind) : seul un nom « Origam… » est un composant', () => {
        expect(countDistinctComponents([
            { to_kind: null, to_slug: null, to_name: 'OrigamMenu' },
            { to_kind: null, to_slug: null, to_name: 'OrigamMenu' },
            { to_kind: null, to_slug: null, to_name: 'useAnchor' }
        ])).toBe(1)
    })

    it('liste vide → 0', () => {
        expect(countDistinctComponents([])).toBe(0)
    })
})

describe('componentCapabilities', () => {
    const full = { a11y: { keyboard: [{ key: 'Enter' }] }, tokens: { excerpt: [{ tokenPath: '--x' }] } }

    it('lit évènements, clavier et tokens', () => {
        expect(componentCapabilities(full, true)).toEqual(['events', 'keyboard', 'tokens'])
    })

    it('un clavier ou des tokens vides ne comptent pas', () => {
        expect(componentCapabilities({ a11y: { keyboard: [] }, tokens: { excerpt: [] } }, false)).toEqual([])
    })

    it('tolère un kind_extra absent', () => {
        expect(componentCapabilities(null, false)).toEqual([])
    })
})

describe('buildEntryExtras', () => {
    it('un composant : taille, capacités et tags (catégorie d\'abord)', () => {
        const extras = buildEntryExtras('component', 'Form & Input', {
            kindExtra: { previewVariants: [{ label: 'default', props: {} }], a11y: { keyboard: [{}] } },
            hasEmits: true,
            familyCount: 3,
            usedByComponentCount: 0,
            valueCount: 0,
            values: [],
            usedBy: []
        }, 'btn')

        expect(extras).toMatchObject({ tileCols: 2, tileRows: 1, highlight: true, previewVariantCount: 1, capabilities: ['events', 'keyboard'] })
        expect(extras.tags.map(t => `${t.type}:${t.key}`)).toEqual(['category:Form & Input', 'capability:events', 'capability:keyboard'])
        expect(extras.tags[0].labelKey).toBe('catalog_categories.component.form_input')
    })

    it('une entrée API : taille issue de used_by seul, pas de capacité', () => {
        const extras = buildEntryExtras('type', 'Layout', { kindExtra: null, hasEmits: false, familyCount: 0, usedByComponentCount: 3, valueCount: 5, values: ['a'], usedBy: [{ slug: 'btn', name: 'Btn' }] }, 'intent')

        expect(extras).toMatchObject({ tileCols: 2, tileRows: 1, highlight: false, capabilities: [], values: ['a'], usedBy: [{ slug: 'btn', name: 'Btn' }], previewVariants: [] })
    })

    it('sans catégorie : pas de tag catégorie', () => {
        expect(buildEntryExtras('util', '', { kindExtra: null, hasEmits: false, familyCount: 0, usedByComponentCount: 0, valueCount: 0, values: [], usedBy: [] }, 'x').tags).toEqual([])
    })
})

describe('distinctComponents', () => {
    it('liste complète, dédoublonnée, triée par nom', () => {
        expect(distinctComponents([
            { to_kind: 'component', to_slug: 'btn', to_name: 'Btn' },
            { to_kind: 'component', to_slug: 'alert', to_name: 'Alert' },
            { to_kind: 'component', to_slug: 'btn', to_name: 'Btn' },
            { to_kind: 'composable', to_slug: 'use-x', to_name: 'useX' }
        ])).toEqual([{ slug: 'alert', name: 'Alert' }, { slug: 'btn', name: 'Btn' }])
    })

    it('constante : slug kebab sans préfixe Origam', () => {
        expect(distinctComponents([{ to_kind: null, to_slug: null, to_name: 'OrigamDataTable' }])).toEqual([{ slug: 'data-table', name: 'DataTable' }])
    })
})

describe('previewVariants / values', () => {
    it('plafonne les aperçus à 4 et les expose sur un composant seulement', () => {
        const pv = Array.from({ length: 7 }, (_, i) => ({ label: `v${i}`, props: {} }))
        const m = { kindExtra: { previewVariants: pv }, hasEmits: false, familyCount: 0, usedByComponentCount: 0, valueCount: 0, values: [], usedBy: [] }

        expect(buildEntryExtras('component', 'X', m, 'x').previewVariants).toHaveLength(4)
        expect(buildEntryExtras('type', 'X', m, 'x').previewVariants).toEqual([])
    })
})

describe('variantes documentées', () => {
    const measures = (previewVariants: unknown[]) => ({ kindExtra: { previewVariants }, hasEmits: false, familyCount: 0, usedByComponentCount: 0, valueCount: 0, values: [], usedBy: [] })

    it('une variante suffit pour le vertical d\'un composant qui a son aquarelle', () => {
        expect(buildEntryExtras('component', 'X', measures([{ label: 'a', props: {} }]), 'btn')).toMatchObject({ tileCols: 1, tileRows: 2, previewVariantCount: 1 })
    })

    it('les variantes comptent même si elles ne se rendraient pas seules (Bracket, ExpansionPanel : plus aucun aperçu dans les cartes)', () => {
        for (const slug of ['bracket', 'expansion-panel', 'audio']) {
            expect(buildEntryExtras('component', 'X', measures([{ label: 'a', props: { src: 'x' } }]), slug)).toMatchObject({ previewVariantCount: 1 })
        }
    })

    it('sans aquarelle, des variantes ne font ni vertical ni mise en avant', () => {
        expect(buildEntryExtras('component', 'X', measures([{ label: 'a', props: {} }]), 'no-such-component')).toMatchObject({ tileCols: 1, tileRows: 1, highlight: false })
    })

    it('famille ET variantes avec aquarelle : mise en avant, horizontale', () => {
        const m = { ...measures([{ label: 'a', props: {} }]), familyCount: 3 }

        expect(buildEntryExtras('component', 'X', m, 'btn')).toMatchObject({ tileCols: 2, tileRows: 1, highlight: true })
    })
})
