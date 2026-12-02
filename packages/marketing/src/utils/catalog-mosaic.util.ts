import type { ICatalogFilters, ICatalogTile } from '~/interfaces/catalog-index.interface'

/** Étendue d'une tuile placée dans la mosaïque. */
interface ISpan {
    cols: number
    rows: number
}

/** Un emplacement réservé d'avance (tuile d'air) : cases 0-indexées, que le placement des cartes contourne. */
export interface IMosaicReserved {
    row: number
    col: number
    cols: number
}

/** Une carte posée : sa première case (0-indexée). */
export interface IMosaicPlacement<T> {
    item: T
    row: number
    col: number
}

/** Résultat du placement : l'ordre à rendre, la case de chaque carte et le nombre de cases sautées faute de tuile qui y tienne (hors fin de grille). */
export interface IMosaicLayout<T> {
    ordered: T[]
    placements: Array<IMosaicPlacement<T>>
    holes: number
}

/**
 * Ordonne les tuiles pour qu'une grille en placement ligne par ligne (SANS `dense`) les range sans trou.
 *
 * Sans `dense`, le navigateur pose chaque tuile à la première case libre située après la précédente. Une tuile double qui ne
 * tient pas dans la fin d'une rangée laisse donc un trou. On simule ce placement : à chaque case libre, on prend la PREMIÈRE
 * tuile restante qui y tient, ce qui déplace le moins possible l'ordre alphabétique d'entrée. Quand aucune ne tient, la case reste
 * vide, exactement comme le navigateur le ferait.
 * Les cases `reserved` (tuiles d'air, posées explicitement) sont occupées d'avance : les cartes les contournent.
 *
 * @param items tuiles dans leur ordre de lecture souhaité (alphabétique)
 * @param columns colonnes de la grille ; à 1 colonne l'ordre ne bouge pas
 * @param reserved cases déjà prises, hors des cartes
 */
export function layoutMosaic<T extends ISpan> (items: readonly T[], columns: number, reserved: readonly IMosaicReserved[] = []): IMosaicLayout<T> {
    if (columns <= 1) return { ordered: [...items], placements: [], holes: 0 }

    const remaining = items.map(item => ({ item, cols: Math.min(item.cols, columns), rows: item.rows }))
    const ordered: T[] = []
    const placements: Array<IMosaicPlacement<T>> = []
    const occupied: boolean[][] = []
    const isFree = (row: number, col: number) => !occupied[row]?.[col]
    const mark = (row: number, col: number) => {
        (occupied[row] ??= new Array<boolean>(columns).fill(false))[col] = true
    }
    const fits = (span: ISpan, row: number, col: number) => {
        if (col + span.cols > columns) return false

        for (let r = row; r < row + span.rows; r++) {
            for (let c = col; c < col + span.cols; c++) {
                if (!isFree(r, c)) return false
            }
        }

        return true
    }

    for (const slot of reserved) {
        for (let c = slot.col; c < Math.min(slot.col + slot.cols, columns); c++) mark(slot.row, c)
    }

    let position = 0
    let holes = 0

    while (remaining.length > 0) {
        const row = Math.floor(position / columns)
        const col = position % columns

        if (!isFree(row, col)) {
            position++
            continue
        }

        const index = remaining.findIndex(entry => fits(entry, row, col))

        if (index === -1) {
            mark(row, col)
            holes++
            position++
            continue
        }

        const [entry] = remaining.splice(index, 1)

        for (let r = row; r < row + entry!.rows; r++) {
            for (let c = col; c < col + entry!.cols; c++) mark(r, c)
        }

        ordered.push(entry!.item)
        placements.push({ item: entry!.item, row, col })
        position += entry!.cols
    }

    return { ordered, placements, holes }
}

/** Ordre de rendu : la mosaïque entière, sans trou autant que les tailles le permettent. */
export function orderMosaic<T extends ISpan> (items: readonly T[], columns: number): T[] {
    return layoutMosaic(items, columns).ordered
}

/** Minuscules, sans accent : la recherche ne distingue ni la casse ni les diacritiques. */
export function normalizeSearch (text: string): string {
    return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim()
}

/** Garde les tuiles qui passent tous les filtres : recherche ET catégories (OU entre elles) ET capacités (ET entre elles) ET composant lié. */
export function filterTiles (tiles: readonly ICatalogTile[], filters: ICatalogFilters): ICatalogTile[] {
    const query = normalizeSearch(filters.query)

    return tiles.filter(tile => {
        if (query && !tile.haystack.includes(query)) return false
        if (filters.categories.length > 0 && (tile.category === null || !filters.categories.includes(tile.category))) return false

        if (filters.uses && !tile.usedBySlugs.includes(filters.uses)) return false

        return filters.capabilities.every(key => tile.tags.some(tag => tag.facet === 'capability' && tag.key === key))
    })
}
