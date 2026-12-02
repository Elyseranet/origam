/**
 * catalog-tile.util.ts — taille des tuiles de la mosaïque (#1680). Pur : aucune lecture de base.
 *
 * Une tuile est plus grande parce qu'elle a quelque chose de plus à montrer :
 * la largeur porte la famille (composants) ou les composants qui l'utilisent (listes API),
 * la hauteur porte les aperçus (composants) ou les valeurs documentées (listes API).
 */

import { API_TILE_MIN_COMPONENTS, API_TILE_MIN_VALUES, COMPONENT_TILE_MIN_FAMILY, OWN_COMPONENT_NAME } from '../consts/catalog-tile.const'
import type { IApiTileInput, ICatalogTileSize, IComponentTileInput, IUsedByRelation } from '../interfaces/catalog-tile.interface'

/** Composants : 2 de large à partir de 2 sous-composants, 2 de haut dès qu'il y a un aperçu de variante. */
export function componentTileSize ({ familyCount, previewVariantCount }: IComponentTileInput): ICatalogTileSize {
    return {
        tileCols: familyCount >= COMPONENT_TILE_MIN_FAMILY ? 2 : 1,
        tileRows: previewVariantCount > 0 ? 2 : 1
    }
}

/** Listes API : 2 de large à partir de 3 composants distincts, 2 de haut à partir de 4 valeurs documentées. */
export function apiTileSize ({ usedByComponentCount, valueCount }: IApiTileInput): ICatalogTileSize {
    return {
        tileCols: usedByComponentCount >= API_TILE_MIN_COMPONENTS ? 2 : 1,
        tileRows: valueCount >= API_TILE_MIN_VALUES ? 2 : 1
    }
}

/**
 * Composants DISTINCTS d'un lot de relations `used_by`. Une relation par prop
 * (TCols → « Col » × 6) ne compte qu'une fois ; les composables sont écartés.
 * Les constantes n'ont pas de `to_kind` : leur `to_name` est un composant s'il s'appelle `Origam…`.
 */
export function countDistinctComponents (rels: ReadonlyArray<IUsedByRelation>): number {
    const seen = new Set<string>()

    for (const r of rels) {
        if (r.to_kind === 'component' && (r.to_slug || r.to_name)) seen.add(r.to_slug ?? r.to_name ?? '')
        else if (!r.to_kind && r.to_name && OWN_COMPONENT_NAME.test(r.to_name)) seen.add(r.to_name)
    }

    return seen.size
}
