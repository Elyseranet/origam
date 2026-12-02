/**
 * catalog-tile.util.spec.ts — taille des tuiles de la mosaïque et dédoublonnage de `used_by` (#1680).
 */
import { describe, expect, it } from 'vitest'

import { apiTileSize, componentTileSize, countDistinctComponents, distinctComponents } from '../../../marketing/src/utils/catalog-tile.util'
import { buildEntryExtras, componentCapabilities } from '../../../marketing/src/utils/catalog-entry-extras.util'

describe('componentTileSize', () => {
    it('1 × 1 sans famille ni aperçu', () => {
        expect(componentTileSize({ familyCount: 0, previewVariantCount: 0 })).toEqual({ tileCols: 1, tileRows: 1 })
    })

    it('un seul sous-composant ne suffit pas pour la largeur', () => {
        expect(componentTileSize({ familyCount: 1, previewVariantCount: 0 }).tileCols).toBe(1)
    })

    it('2 sous-composants → largeur 2', () => {
        expect(componentTileSize({ familyCount: 2, previewVariantCount: 0 })).toEqual({ tileCols: 2, tileRows: 1 })
    })

    it('un aperçu suffit pour la hauteur 2', () => {
        expect(componentTileSize({ familyCount: 0, previewVariantCount: 1 })).toEqual({ tileCols: 1, tileRows: 2 })
    })

    it('famille et aperçus → 2 × 2', () => {
        expect(componentTileSize({ familyCount: 24, previewVariantCount: 6 })).toEqual({ tileCols: 2, tileRows: 2 })
    })
})

describe('apiTileSize', () => {
    it.each([
        [0, 0, 1, 1],
        [2, 3, 1, 1],
        [3, 3, 2, 1],
        [2, 4, 1, 2],
        [3, 4, 2, 2]
    ])('%i composants, %i valeurs → %i × %i', (usedByComponentCount, valueCount, tileCols, tileRows) => {
        expect(apiTileSize({ usedByComponentCount, valueCount })).toEqual({ tileCols, tileRows })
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

        expect(extras).toMatchObject({ tileCols: 2, tileRows: 2, previewVariantCount: 1, capabilities: ['events', 'keyboard'] })
        expect(extras.tags.map(t => `${t.type}:${t.key}`)).toEqual(['category:Form & Input', 'capability:events', 'capability:keyboard'])
        expect(extras.tags[0].labelKey).toBe('catalog_categories.component.form_input')
    })

    it('une entrée API : taille issue de used_by et des valeurs, pas de capacité', () => {
        const extras = buildEntryExtras('type', 'Layout', { kindExtra: null, hasEmits: false, familyCount: 0, usedByComponentCount: 3, valueCount: 5, values: ['a'], usedBy: [{ slug: 'btn', name: 'Btn' }] }, 'intent')

        expect(extras).toMatchObject({ tileCols: 2, tileRows: 2, capabilities: [], values: ['a'], usedBy: [{ slug: 'btn', name: 'Btn' }], previewVariants: [] })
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

describe('aperçus qui se rendent', () => {
    const measures = (previewVariants: unknown[]) => ({ kindExtra: { previewVariants }, hasEmits: false, familyCount: 0, usedByComponentCount: 0, valueCount: 0, values: [], usedBy: [] })

    it('une tuile n\'est haute que si un aperçu se rend', () => {
        const extras = buildEntryExtras('component', 'X', measures([{ label: 'a', props: { color: 'primary' } }]), 'btn')

        expect(extras).toMatchObject({ tileRows: 2, previewVariantCount: 1 })
    })

    it('Bracket : ses variantes exigent des rounds que la base ne porte pas, donc tuile basse et aucun aperçu', () => {
        const extras = buildEntryExtras('component', 'X', measures([{ label: 'single', props: { variant: 'single-elimination' } }]), 'bracket')

        expect(extras).toMatchObject({ tileRows: 1, previewVariantCount: 0, previewVariants: [] })
    })

    it('bottom-nav (position fixed) et expansion-panel (sans parent) ne rendent rien dans une tuile', () => {
        for (const slug of ['bottom-nav', 'expansion-panel']) {
            expect(buildEntryExtras('component', 'X', measures([{ label: 'a', props: {} }]), slug)).toMatchObject({ tileRows: 1, previewVariantCount: 0 })
        }
    })

    it('Audio et Video : une variante à `src` est un média en 404, pas un aperçu', () => {
        const extras = buildEntryExtras('component', 'X', measures([{ label: 'a', props: { src: '/audio/sample.mp3' } }]), 'audio')

        expect(extras).toMatchObject({ tileRows: 1, previewVariantCount: 0, previewVariants: [] })
    })

    it('mélange : seules les variantes qui se rendent comptent et sont exposées', () => {
        const extras = buildEntryExtras('component', 'X', measures([{ label: 'a', props: { src: 'x' } }, { label: 'b', props: {} }]), 'video')

        expect(extras.previewVariantCount).toBe(1)
        expect(extras.previewVariants).toEqual([{ label: 'b', props: {} }])
    })
})
