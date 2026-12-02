import type { ICatalogFilters, ICatalogTile } from '~/interfaces/catalog-index.interface'

/** Étendue d'une tuile placée dans la mosaïque. */
interface ISpan {
    cols: number
    rows: number
    /** Tuile mise en avant : deux d'entre elles sont espacées d'au moins `HIGHLIGHT_MIN_GAP_ROWS` rangées. */
    highlight?: boolean
}

/** Rangées minimum entre deux tuiles mises en avant, pour qu'elles restent des accents et non un motif. */
export const HIGHLIGHT_MIN_GAP_ROWS = 3

/** Résultat du placement : l'ordre à rendre et le nombre de cases sautées faute de tuile qui y tienne (hors fin de grille). */
export interface IMosaicLayout<T> {
    ordered: T[]
    holes: number
}

/**
 * Ordonne les tuiles pour qu'une grille en placement ligne par ligne (SANS `dense`) les range sans trou.
 *
 * Sans `dense`, le navigateur pose chaque tuile à la première case libre située après la précédente. Une tuile double qui ne
 * tient pas dans la fin d'une rangée laisse donc un trou. On simule ce placement : à chaque case libre, on prend la PREMIÈRE
 * tuile restante qui y tient, ce qui déplace le moins possible l'ordre alphabétique d'entrée. Quand aucune ne tient, la case reste
 * vide, exactement comme le navigateur le ferait.
 * Une tuile mise en avant n'est prise que si la précédente est à 3 rangées au moins (s'il ne reste qu'elles, celles qui ne le sont pas perdent leur mise en avant).
 *
 * @param items tuiles dans leur ordre de lecture souhaité (alphabétique)
 * @param columns colonnes de la grille ; à 1 colonne l'ordre ne bouge pas
 */
export function layoutMosaic<T extends ISpan> (items: readonly T[], columns: number): IMosaicLayout<T> {
    if (columns <= 1) return { ordered: [...items], holes: 0 }

    const remaining = items.map(item => ({ item, cols: Math.min(item.cols, columns), rows: item.rows, highlight: item.highlight }))
    const ordered: T[] = []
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

    let position = 0
    let holes = 0
    let lastHighlightRow = -HIGHLIGHT_MIN_GAP_ROWS

    while (remaining.length > 0) {
        const row = Math.floor(position / columns)
        const col = position % columns

        if (!isFree(row, col)) {
            position++
            continue
        }

        const spaced = (entry: ISpan) => !entry.highlight || row - lastHighlightRow >= HIGHLIGHT_MIN_GAP_ROWS
        const onlyHighlights = remaining.every(entry => entry.item.highlight)
        const index = remaining.findIndex(entry => fits(entry, row, col) && (onlyHighlights || spaced(entry)))
        // Il ne reste que des mises en avant et aucune n'est assez éloignée : plutôt que des cases vides ou un espacement rompu,
        // la tuile prend sa place SANS mise en avant (la rareté vaut mieux que la grappe).
        const demoted = index !== -1 && remaining[index]!.highlight === true && !spaced(remaining[index]!)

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

        if (entry!.item.highlight && !demoted) lastHighlightRow = row

        ordered.push(demoted ? { ...entry!.item, highlight: false } : entry!.item)
        position += entry!.cols
    }

    return { ordered, holes }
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
