import { describe, expect, it } from 'vitest'
import { filterTiles, layoutMosaic, normalizeSearch, orderMosaic } from '../../../marketing/src/utils/catalog-mosaic.util'
import type { ICatalogTile } from '../../../marketing/src/interfaces/catalog-index.interface'

interface IBox { name: string, cols: number, rows: number, highlight?: boolean }

const box = (name: string, cols = 1, rows = 1, highlight = false): IBox => ({ name, cols, rows, highlight })

/** Rejoue le placement « première case libre après la précédente » du navigateur, sans `dense`, et compte les cases sautées. */
function browserHoles (items: IBox[], columns: number): number {
    const occupied = new Set<string>()
    let row = 0
    let col = 0
    let holes = 0

    for (const item of items) {
        const cols = Math.min(item.cols, columns)

        for (;;) {
            if (col + cols > columns) {
                row++
                col = 0
                continue
            }

            let free = true

            for (let r = row; r < row + item.rows; r++) {
                for (let c = col; c < col + cols; c++) if (occupied.has(`${ r }:${ c }`)) free = false
            }

            if (free) break

            col++
        }

        for (let r = row; r < row + item.rows; r++) {
            for (let c = col; c < col + cols; c++) occupied.add(`${ r }:${ c }`)
        }

        col += cols
    }

    const lastRow = Math.max(...[...occupied].map(key => Number(key.split(':')[0])))

    for (let r = 0; r < lastRow; r++) {
        for (let c = 0; c < columns; c++) if (!occupied.has(`${ r }:${ c }`)) holes++
    }

    return holes
}

describe('layoutMosaic : cartes v4', () => {
    const rowOf = (ordered: IBox[], name: string, columns = 4) => {
        const occupied = new Set<string>()
        let row = 0
        let col = 0

        for (const item of ordered) {
            const cols = Math.min(item.cols, columns)

            for (;;) {
                if (col + cols > columns) { row++; col = 0; continue }

                let free = true

                for (let r = row; r < row + item.rows; r++) for (let c = col; c < col + cols; c++) if (occupied.has(`${ r }:${ c }`)) free = false

                if (free) break

                col++
            }

            for (let r = row; r < row + item.rows; r++) for (let c = col; c < col + cols; c++) occupied.add(`${ r }:${ c }`)

            if (item.name === name) return row

            col += cols
        }

        return -1
    }

    it('espace les cartes mises en avant d\'au moins 3 rangées, sans perdre ni dupliquer une carte', () => {
        const items = [
            box('hi1', 2, 1, true), box('hi2', 2, 1, true), box('hi3', 2, 1, true),
            ...Array.from({ length: 40 }, (_, i) => box(`s${ String(i).padStart(2, '0') }`))
        ]
        const ordered = orderMosaic(items, 4)
        const rows = ['hi1', 'hi2', 'hi3'].map(name => rowOf(ordered, name))

        expect(ordered).toHaveLength(items.length)
        expect(rows[1]! - rows[0]!).toBeGreaterThanOrEqual(3)
        expect(rows[2]! - rows[1]!).toBeGreaterThanOrEqual(3)
        expect(browserHoles(ordered, 4)).toBe(0)
    })

    it('une carte verticale (1 × 2) ne laisse aucun trou et le DOM suit le placement', () => {
        const items = [box('a'), box('v', 1, 2), box('b'), box('c'), box('d'), box('e'), box('f'), box('g')]
        const { ordered, holes } = layoutMosaic(items, 4)

        expect(holes).toBe(0)
        expect(browserHoles(ordered, 4)).toBe(0)
        expect(ordered.map(i => i.name)).toHaveLength(items.length)
    })

    it('s\'il ne reste que des cartes mises en avant trop proches, les suivantes perdent leur mise en avant : ni grappe, ni trou', () => {
        const { ordered, holes } = layoutMosaic([box('hi1', 2, 1, true), box('hi2', 2, 1, true), box('hi3', 2, 1, true)], 4)

        expect(ordered).toHaveLength(3)
        expect(holes).toBe(0)
        expect(ordered.map(i => i.highlight)).toEqual([true, false, false])
        expect(browserHoles(ordered, 4)).toBe(0)
    })

    it('les mises en avant restantes sont toutes espacées d\'au moins 3 rangées, même quand la fin de liste n\'a plus de carrés', () => {
        const items = [...Array.from({ length: 8 }, (_, i) => box(`s${ i }`)), ...Array.from({ length: 6 }, (_, i) => box(`z-hi${ i }`, 2, 1, true))]
        const ordered = orderMosaic(items, 4)
        const rows = ordered.filter(i => i.highlight).map(i => rowOf(ordered, i.name))

        for (let i = 1; i < rows.length; i++) expect(rows[i]! - rows[i - 1]!).toBeGreaterThanOrEqual(3)
    })
})

describe('layoutMosaic', () => {
    it('keeps the input order when everything is 1 × 1', () => {
        const items = ['a', 'b', 'c', 'd', 'e'].map(name => box(name))

        expect(orderMosaic(items, 4).map(i => i.name)).toEqual(['a', 'b', 'c', 'd', 'e'])
    })

    it('keeps the input order on a single column, spans included', () => {
        const items = [box('a', 2, 2), box('b'), box('c', 2)]

        expect(orderMosaic(items, 1).map(i => i.name)).toEqual(['a', 'b', 'c'])
    })

    it('moves a 1 × 1 forward so a wide tile never leaves a hole at the end of a row', () => {
        const items = [box('a'), box('b'), box('c'), box('wide', 2), box('d'), box('e')]
        const { ordered, holes } = layoutMosaic(items, 4)

        expect(holes).toBe(0)
        expect(ordered.map(i => i.name)).toEqual(['a', 'b', 'c', 'd', 'wide', 'e'])
        expect(browserHoles(ordered, 4)).toBe(0)
    })

    it('fills the cells beside a 2 × 2 tile before moving on', () => {
        const items = [box('big', 2, 2), box('a'), box('b'), box('c'), box('d'), box('e'), box('f')]
        const { ordered, holes } = layoutMosaic(items, 4)

        expect(holes).toBe(0)
        expect(browserHoles(ordered, 4)).toBe(0)
        expect(ordered[0]!.name).toBe('big')
    })

    it('never loses or duplicates a tile', () => {
        const items = [box('a', 2, 2), box('b', 2), box('c', 1, 2), box('d'), box('e', 2), box('f'), box('g', 2, 2), box('h')]
        const names = orderMosaic(items, 4).map(i => i.name).sort()

        expect(names).toEqual(items.map(i => i.name).sort())
    })

    it('matches the browser: the reported holes are the ones a real grid leaves', () => {
        const items = [box('a', 2), box('b', 2), box('c', 2, 2), box('d', 2), box('e', 2)]
        const { ordered, holes } = layoutMosaic(items, 4)

        expect(browserHoles(ordered, 4)).toBe(holes)
    })

    it('leaves no hole across a realistic mix on 4 and on 2 columns', () => {
        const items: IBox[] = []
        const spans: Array<[number, number]> = [[2, 2], [2, 1], [1, 2], [1, 1], [1, 1], [1, 1], [2, 1], [1, 2], [1, 1], [1, 1]]

        for (let i = 0; i < 60; i++) {
            const [cols, rows] = spans[i % spans.length]!
            items.push(box(`n${ i }`, cols, rows))
        }

        for (const columns of [4, 2]) {
            const { ordered, holes } = layoutMosaic(items, columns)

            expect(browserHoles(ordered, columns)).toBe(holes)
            expect(holes).toBeLessThanOrEqual(1)
        }
    })

    it('clamps a tile wider than the grid', () => {
        expect(orderMosaic([box('a', 2), box('b')], 2).map(i => i.name)).toEqual(['a', 'b'])
    })
})

describe('normalizeSearch', () => {
    it('drops case and accents', () => {
        expect(normalizeSearch('  Évènements ')).toBe('evenements')
    })
})

describe('filterTiles', () => {
    const tile = (name: string, category: string | null, tagKeys: string[], extra = '', usedBySlugs: string[] = []): ICatalogTile => ({
        slug: name,
        name,
        to: `/x/${ name }`,
        icon: 'og-c-button',
        category,
        description: null,
        cols: 1,
        rows: 1,
        tags: tagKeys.map(key => ({ facet: 'capability', key, label: key })),
        family: [],
        usedBy: [],
        usedBySlugs,
        usedByCount: usedBySlugs.length,
        values: [],
        valuesCount: 0,
        previews: [],
        nature: null,
        haystack: normalizeSearch(`${ name } ${ extra }`)
    })

    const tiles = [
        tile('Btn', 'Form', ['events', 'keyboard']),
        tile('Card', 'Display', ['events']),
        tile('Alert', 'Feedback', ['tokens'], 'Évènement')
    ]

    it('returns everything with no filter', () => {
        expect(filterTiles(tiles, { query: '', categories: [], capabilities: [], uses: '' })).toHaveLength(3)
    })

    it('searches the haystack without accents', () => {
        expect(filterTiles(tiles, { query: 'evenement', categories: [], capabilities: [], uses: '' }).map(t => t.name)).toEqual(['Alert'])
    })

    it('combines categories with OR', () => {
        expect(filterTiles(tiles, { query: '', categories: ['Form', 'Display'], capabilities: [], uses: '' }).map(t => t.name)).toEqual(['Btn', 'Card'])
    })

    it('combines capabilities with AND', () => {
        expect(filterTiles(tiles, { query: '', categories: [], capabilities: ['events', 'keyboard'], uses: '' }).map(t => t.name)).toEqual(['Btn'])
    })

    it('combines the three facets with AND between them', () => {
        expect(filterTiles(tiles, { query: 'c', categories: ['Display'], capabilities: ['events'], uses: '' }).map(t => t.name)).toEqual(['Card'])
    })

    it('keeps only the entries linked to the chosen component, whatever the list shows', () => {
        const linked = [tile('TIntent', 'Color', [], '', ['btn', 'chip']), tile('TDensity', 'Layout', [], '', ['select']), tile('TPlain', 'Layout', [])]

        expect(filterTiles(linked, { query: '', categories: [], capabilities: [], uses: 'chip' }).map(t => t.name)).toEqual(['TIntent'])
        expect(filterTiles(linked, { query: '', categories: ['Layout'], capabilities: [], uses: 'chip' })).toHaveLength(0)
        expect(filterTiles(linked, { query: '', categories: [], capabilities: [], uses: '' })).toHaveLength(3)
    })

    it('drops a tile with no category as soon as a category is selected', () => {
        expect(filterTiles([tile('X', null, [])], { query: '', categories: ['Form'], capabilities: [], uses: '' })).toHaveLength(0)
    })
})
