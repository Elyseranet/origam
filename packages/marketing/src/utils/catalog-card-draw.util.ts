/**
 * catalog-card-draw.util.ts — tirage du format de chaque carte du catalogue (#1680). Pur et déterministe.
 *
 * Le format n'est pas une propriété de la donnée mais un tirage fait au rendu, pour que les listes montrent « de tout ».
 * Chaque carte tire SON format à partir de `hash(graine, slug)`, jamais d'un flux partagé : filtrer la liste ne change donc
 * le format d'aucune carte, et le même couple (graine, slug) donne le même résultat côté serveur et au client (pas de
 * décalage d'hydratation). Aucun `Math.random()` ici : la graine est tirée UNE fois, hors de ce module.
 */

import type { ICatalogCardDraw, ICatalogCardDrawInput } from '../interfaces/catalog-index.interface'
import type { TCatalogCardShape } from '../types/catalog-tile.type'

/** Flottant dans [0, 1) dérivé de (graine, slug, sel) : FNV-1a sur le texte, puis un tour de mulberry32. */
export function unitFor (seed: number, slug: string, salt: string): number {
    let h = 2166136261 ^ seed

    for (const char of `${ salt }:${ slug }`) {
        h = Math.imul(h ^ char.charCodeAt(0), 16777619)
    }

    h = (h + 0x6D2B79F5) | 0
    let t = Math.imul(h ^ (h >>> 15), 1 | h)

    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t

    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

/** Un format parmi ceux que la carte peut porter, au prorata des poids ; `square` si aucun poids ne s'applique. */
function pickShape (shapes: readonly TCatalogCardShape[], weights: Readonly<Record<TCatalogCardShape, number>>, unit: number): TCatalogCardShape {
    const total = shapes.reduce((sum, shape) => sum + Math.max(0, weights[shape]), 0)

    if (total <= 0) return 'square'

    let cursor = unit * total

    for (const shape of shapes) {
        cursor -= Math.max(0, weights[shape])
        if (cursor < 0) return shape
    }

    return shapes[shapes.length - 1] ?? 'square'
}

/**
 * Tire le format de chaque carte parmi ceux qu'elle peut porter, puis désigne au plus `maxHighlights` cartes mises en avant
 * parmi celles qui sont tombées en horizontal ET sont éligibles. Une carte qui ne peut être que carrée le reste.
 */
export function drawCardFormats (
    items: readonly ICatalogCardDrawInput[],
    seed: number,
    weights: Readonly<Record<TCatalogCardShape, number>>,
    maxHighlights: number
): Map<string, ICatalogCardDraw> {
    const draws = new Map<string, ICatalogCardDraw>()

    for (const item of items) {
        const allowed = item.shapes.length > 0 ? item.shapes : (['square'] as const)

        draws.set(item.slug, { shape: pickShape(allowed, weights, unitFor(seed, item.slug, 'shape')), highlight: false })
    }

    items
        .filter(item => item.highlightable && draws.get(item.slug)?.shape === 'horizontal')
        .map(item => ({ slug: item.slug, rank: unitFor(seed, item.slug, 'highlight') }))
        .sort((a, b) => a.rank - b.rank || a.slug.localeCompare(b.slug, 'en'))
        .slice(0, Math.max(0, maxHighlights))
        .forEach(({ slug }) => { draws.get(slug)!.highlight = true })

    return draws
}
