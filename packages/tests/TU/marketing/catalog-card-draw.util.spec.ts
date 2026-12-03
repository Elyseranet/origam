/**
 * catalog-card-draw.util.spec.ts — tirage déterministe du format des cartes du catalogue (#1680).
 */
import { describe, expect, it } from 'vitest'

import { drawCardFormats, unitFor } from '../../../marketing/src/utils/catalog-card-draw.util'
import type { ICatalogCardDrawInput } from '../../../marketing/src/interfaces/catalog-index.interface'

const WEIGHTS = { square: 4, horizontal: 3, vertical: 3 }
const ALL = ['square', 'horizontal', 'vertical'] as const

const entries = (count: number, withArt: (i: number) => boolean = () => true): ICatalogCardDrawInput[] =>
    Array.from({ length: count }, (_, i) => ({
        slug: `entry-${ i }`,
        shapes: withArt(i) ? [...ALL] : ['square']
    }))

describe('unitFor', () => {
    it('reste dans [0, 1)', () => {
        for (let i = 0; i < 500; i++) {
            const value = unitFor(i * 7919, `slug-${ i }`, 'shape')

            expect(value).toBeGreaterThanOrEqual(0)
            expect(value).toBeLessThan(1)
        }
    })

    it('même (graine, slug, sel) → même valeur ; une autre graine ou un autre sel → une autre', () => {
        expect(unitFor(42, 'btn', 'shape')).toBe(unitFor(42, 'btn', 'shape'))
        expect(unitFor(42, 'btn', 'shape')).not.toBe(unitFor(43, 'btn', 'shape'))
        expect(unitFor(42, 'btn', 'shape')).not.toBe(unitFor(42, 'btn', 'other'))
    })
})

describe('drawCardFormats', () => {
    it('même graine → même tirage', () => {
        const items = entries(95)

        expect([...drawCardFormats(items, 123456, WEIGHTS)]).toEqual([...drawCardFormats(items, 123456, WEIGHTS)])
    })

    it('une autre graine change le tirage', () => {
        const items = entries(95)
        const shapes = (seed: number) => [...drawCardFormats(items, seed, WEIGHTS).values()].map(draw => draw.shape).join()

        expect(shapes(1)).not.toBe(shapes(2))
    })

    it('une carte garde son format quand la liste est filtrée', () => {
        const items = entries(95)
        const full = drawCardFormats(items, 777, WEIGHTS)
        const filtered = drawCardFormats(items.filter((_, i) => i % 3 === 0), 777, WEIGHTS)

        for (const [slug, draw] of filtered) expect(draw.shape).toBe(full.get(slug)!.shape)
    })

    it('une carte sans aquarelle n\'est jamais horizontale ni verticale', () => {
        const items = entries(300, i => i % 2 === 0)

        for (const seed of [1, 99, 123456789]) {
            const draws = drawCardFormats(items, seed, WEIGHTS)

            for (const item of items.filter(i => i.shapes.length === 1)) {
                expect(draws.get(item.slug)).toEqual({ shape: 'square' })
            }
        }
    })

    it('une liste API (carré ou horizontal) ne tire jamais de vertical', () => {
        const items: ICatalogCardDrawInput[] = Array.from({ length: 200 }, (_, i) => ({ slug: `t-${ i }`, shapes: ['square', 'horizontal'] }))
        const draws = [...drawCardFormats(items, 5, { square: 1, horizontal: 1, vertical: 0 }).values()]

        expect(draws.some(draw => draw.shape === 'vertical')).toBe(false)
        expect(draws.some(draw => draw.shape === 'horizontal')).toBe(true)
    })

    it('donne « de tout » : les trois formats sortent sur une liste de 83 aquarelles, dans la proportion des poids', () => {
        const counts = { square: 0, horizontal: 0, vertical: 0 }

        for (const draw of drawCardFormats(entries(83), 2026, WEIGHTS).values()) counts[draw.shape]++

        expect(counts.square).toBeGreaterThan(20)
        expect(counts.horizontal).toBeGreaterThan(14)
        expect(counts.vertical).toBeGreaterThan(14)
    })

    it('des poids à zéro retombent sur le carré', () => {
        const draws = drawCardFormats(entries(10), 1, { square: 0, horizontal: 0, vertical: 0 })

        expect([...draws.values()].every(draw => draw.shape === 'square')).toBe(true)
    })
})
