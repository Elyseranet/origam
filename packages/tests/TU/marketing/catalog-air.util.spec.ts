/**
 * catalog-air.util.spec.ts — position et alternance des tuiles d'air du catalogue (#1680).
 */
import { describe, expect, it } from 'vitest'

import { CATALOG_AIR_EVERY_ROWS, CATALOG_AIR_TEXTURES } from '../../../marketing/src/consts/catalog-air.const'
import { airPastel, airTexture, estimateRows, isAirShownCompact, planAirSlots } from '../../../marketing/src/utils/catalog-air.util'
import { layoutMosaic } from '../../../marketing/src/utils/catalog-mosaic.util'

const COMPONENT = CATALOG_AIR_EVERY_ROWS.COMPONENT
const API = CATALOG_AIR_EVERY_ROWS.API

describe('planAirSlots', () => {
    it('aucune tuile sous 6 rangées, une dès 6', () => {
        for (const rows of [0, 1, 5]) expect(planAirSlots(rows, 4, COMPONENT)).toEqual([])
        expect(planAirSlots(6, 4, COMPONENT)).toHaveLength(1)
    })

    it('la 3e rangée puis toutes les 6, jamais la dernière (1-indexé : 3, 9, 15…)', () => {
        const rows = planAirSlots(24, 4, COMPONENT).map(slot => slot.row + 1)

        expect(rows).toEqual([3, 9, 15, 21])
        expect(rows.every(row => row < 24)).toBe(true)
        // Une rangée de plus : la 4e tuile de la dernière rangée n'existe pas.
        expect(planAirSlots(21, 4, COMPONENT).map(slot => slot.row + 1)).toEqual([3, 9, 15])
    })

    it('toutes les 8 rangées sur les listes API', () => {
        expect(planAirSlots(30, 4, API).map(slot => slot.row + 1)).toEqual([3, 11, 19, 27])
    })

    it('à gauche aux rangs pairs, à droite aux rangs impairs, sur 2 colonnes', () => {
        const slots = planAirSlots(30, 4, COMPONENT)

        expect(slots.map(slot => slot.col)).toEqual([0, 2, 0, 2, 0])
        expect(slots.every(slot => slot.cols === 2)).toBe(true)
        expect(planAirSlots(30, 2, COMPONENT).every(slot => slot.col === 0)).toBe(true)
    })

    it('une colonne : pas de plan propre (la mosaïque prend celui du bureau)', () => {
        expect(planAirSlots(30, 1, COMPONENT)).toEqual([])
    })

    it('est déterministe : mêmes entrées, mêmes tuiles', () => {
        expect(planAirSlots(40, 4, COMPONENT)).toEqual(planAirSlots(40, 4, COMPONENT))
    })
})

describe('alternance par rang', () => {
    it('texture = rang % 6, sur les 6 textures', () => {
        expect([0, 1, 2, 3, 4, 5, 6, 7, 11, 12].map(airTexture)).toEqual([0, 1, 2, 3, 4, 5, 0, 1, 5, 0])
        expect(CATALOG_AIR_TEXTURES).toHaveLength(6)
    })

    it('pastel = rang % 2 (sakura, lavande)', () => {
        expect([0, 1, 2, 3].map(rank => airPastel(rank, false))).toEqual(['sakura', 'lavande', 'sakura', 'lavande'])
    })

    it('à une colonne : rangs pairs seulement, pastel = (rang ÷ 2) % 2', () => {
        const shown = [0, 1, 2, 3, 4, 5, 6].filter(isAirShownCompact)

        expect(shown).toEqual([0, 2, 4, 6])
        expect(shown.map(rank => airPastel(rank, true))).toEqual(['sakura', 'lavande', 'sakura', 'lavande'])
    })
})

describe('estimateRows', () => {
    it('compte les cases (carré 1, horizontal 2, vertical 2) réparties sur les colonnes', () => {
        const items = [{ cols: 1, rows: 1 }, { cols: 2, rows: 1 }, { cols: 1, rows: 2 }]

        expect(estimateRows(items, 4)).toBe(2)
        expect(estimateRows([...items, ...items], 4)).toBe(3)
        expect(estimateRows(items, 2)).toBe(3)
    })
})

describe('tuiles d\'air + placement des cartes', () => {
    it('sur une liste de 95 cartes mélangées : aucun trou, aucune carte sur une tuile, jamais la dernière rangée', () => {
        const shapes = [{ cols: 1, rows: 1 }, { cols: 2, rows: 1 }, { cols: 1, rows: 2 }, { cols: 1, rows: 1 }]
        const items = Array.from({ length: 95 }, (_, i) => ({ id: i, ...shapes[(i * 7 + (i >> 2)) % shapes.length]! }))
        const slots = planAirSlots(estimateRows(items, 4), 4, COMPONENT)
        const { placements, holes } = layoutMosaic(items, 4, slots)
        const taken = new Set(slots.flatMap(slot => [0, 1].map(k => `${ slot.row }:${ slot.col + k }`)))

        expect(slots.length).toBeGreaterThan(0)
        expect(holes).toBe(0)

        for (const { item, row, col } of placements) {
            for (let r = row; r < row + item.rows; r++) {
                for (let c = col; c < col + item.cols; c++) {
                    expect(taken.has(`${ r }:${ c }`), `${ r }:${ c }`).toBe(false)
                    taken.add(`${ r }:${ c }`)
                }
            }
        }

        const lastRow = Math.max(...placements.map(p => p.row + p.item.rows - 1))

        expect(Math.max(...slots.map(slot => slot.row))).toBeLessThan(lastRow)
    })
})
