/**
 * catalog-air.util.ts — tuiles d'air du catalogue (#1680). Pur et déterministe : aucune graine, aucun hasard.
 *
 * Une tuile décorative 2×1, sans contenu, aère la mosaïque toutes les N rangées (6 ; 8 sur les listes API) à partir de la 3e,
 * jamais sur la dernière. Position FIXE : seul le format des cartes est tiré au hasard. Sous 6 rangées, aucune.
 * Tout le reste (texture, pastel, côté) se déduit du rang de la tuile.
 */

import { CATALOG_AIR_FIRST_ROW, CATALOG_AIR_MIN_ROWS, CATALOG_AIR_PASTELS, CATALOG_AIR_SPAN, CATALOG_AIR_TEXTURES } from '../consts/catalog-air.const'
import type { ICatalogAirSlot, ICatalogAirTile } from '../interfaces/catalog-air.interface'

/** Rangées qu'occuperait la liste sans tuile d'air : le nombre de cases, réparti sur les colonnes. */
export function estimateRows (items: ReadonlyArray<{ cols: number, rows: number }>, columns: number): number {
    return Math.ceil(items.reduce((sum, item) => sum + Math.min(item.cols, columns) * item.rows, 0) / columns)
}

/**
 * Emplacements des tuiles d'air d'une liste qui tient en `rows` rangées : la 3e puis toutes les `every`, jamais la dernière ;
 * à gauche aux rangs pairs, à droite aux rangs impairs. `[]` sous `CATALOG_AIR_MIN_ROWS` rangées ou sous 2 colonnes.
 */
export function planAirSlots (rows: number, columns: number, every: number): ICatalogAirSlot[] {
    if (rows < CATALOG_AIR_MIN_ROWS || columns < CATALOG_AIR_SPAN) return []

    const slots: ICatalogAirSlot[] = []

    // `row` est 0-indexé : la 3e rangée est la rangée 2 ; `row + 1 < rows` garde la dernière rangée.
    for (let row = CATALOG_AIR_FIRST_ROW - 1, rank = 0; row + 1 < rows; row += every, rank++) {
        slots.push({ rank, row, col: rank % 2 === 0 ? 0 : columns - CATALOG_AIR_SPAN, cols: CATALOG_AIR_SPAN })
    }

    return slots
}

/** Texture T1 à T6 (0 à 5) : `rang % 6`. */
export function airTexture (rank: number): number {
    return rank % CATALOG_AIR_TEXTURES.length
}

/** Pastel : `rang % 2` ; à une colonne seuls les rangs pairs s'affichent, le pastel suit donc `(rang ÷ 2) % 2`. */
export function airPastel (rank: number, compact: boolean) {
    return CATALOG_AIR_PASTELS[(compact ? Math.floor(rank / 2) : rank) % CATALOG_AIR_PASTELS.length]!
}

/** À une colonne, une tuile sur deux : les rangs pairs. */
export function isAirShownCompact (rank: number): boolean {
    return rank % 2 === 0
}

export function toAirTile (slot: ICatalogAirSlot): ICatalogAirTile {
    return { ...slot, texture: airTexture(slot.rank), pastel: airPastel(slot.rank, false), pastelCompact: airPastel(slot.rank, true) }
}
