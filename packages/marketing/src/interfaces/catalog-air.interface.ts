import type { TCatalogAirPastel } from '~/types/catalog-air.type'

/** Un emplacement de tuile d'air, 0-indexé : `rank` est son rang dans la liste, dont tout le reste se déduit. */
export interface ICatalogAirSlot {
    rank: number
    row: number
    col: number
    cols: number
}

/** Une couche d'une texture : le fichier de chaque mode (identique quand l'image sert aux deux). */
export interface ICatalogAirLayer {
    light: string
    dark: string
    /** Largeur d'affichage (px), pour `sizes`. */
    width: number
}

/** Une tuile d'air prête à s'afficher. */
export interface ICatalogAirTile extends ICatalogAirSlot {
    /** Texture 0 à 5. */
    texture: number
    /** Pastel au bureau et à une colonne (rangs pairs seulement, pastel recalculé pour continuer d'alterner). */
    pastel: TCatalogAirPastel
    pastelCompact: TCatalogAirPastel
}

export interface ICatalogAirTileProps {
    air: ICatalogAirTile
    /** Une colonne : bandeau de 96 px. */
    compact: boolean
}
