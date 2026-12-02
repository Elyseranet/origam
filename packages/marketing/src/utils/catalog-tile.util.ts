/**
 * catalog-tile.util.ts — taille des tuiles de la mosaïque (#1680). Pur : aucune lecture de base.
 *
 * Trois formats : carré (texte seul), horizontal (image à gauche), vertical (image en haut). La donnée dit les formats
 * possibles ; le tirage au rendu choisit (`catalog-card-draw.util.ts`).
 */

import { API_TILE_MIN_COMPONENTS, OWN_COMPONENT_NAME } from '../consts/catalog-tile.const'
import type { IApiTileInput, ICatalogComponentRef, ICatalogTileSize, IComponentTileInput, IUsedByRelation } from '../interfaces/catalog-tile.interface'

/**
 * Composants : avec une aquarelle, les trois formats sont possibles et la mise en avant aussi (elle tombe sur un
 * horizontal) ; sans, carré seulement.
 */
export function componentTileSize ({ hasWatercolor }: IComponentTileInput): ICatalogTileSize {
    return hasWatercolor
        ? { tileShapes: ['square', 'horizontal', 'vertical'], highlightable: true }
        : { tileShapes: ['square'], highlightable: false }
}

/** Listes API : carré, ou horizontal dès 3 composants distincts (leurs aquarelles sur la planche) ; ni vertical ni mise en avant. */
export function apiTileSize ({ usedByComponentCount }: IApiTileInput): ICatalogTileSize {
    return { tileShapes: usedByComponentCount >= API_TILE_MIN_COMPONENTS ? ['square', 'horizontal'] : ['square'], highlightable: false }
}

/**
 * Composants DISTINCTS d'un lot de relations `used_by`, triés par nom. Une relation par prop
 * (TCols → « Col » × 6) ne compte qu'une fois ; les composables sont écartés.
 * Les constantes n'ont pas de `to_kind` : leur `to_name` est un composant s'il s'appelle `Origam…`
 * (nom sans préfixe, slug en kebab-case, comme pour les composants).
 */
export function distinctComponents (rels: ReadonlyArray<IUsedByRelation>): ICatalogComponentRef[] {
    const seen = new Map<string, ICatalogComponentRef>()

    for (const r of rels) {
        if (r.to_kind === 'component' && (r.to_slug || r.to_name)) {
            const slug = r.to_slug ?? kebab(r.to_name ?? '')

            seen.set(slug, { slug, name: r.to_name ?? slug })
        } else if (!r.to_kind && r.to_name && OWN_COMPONENT_NAME.test(r.to_name)) {
            const name = r.to_name.replace(/^Origam/, '')
            const slug = kebab(name)

            seen.set(slug, { slug, name })
        }
    }

    return [...seen.values()].sort((a, b) => a.name.localeCompare(b.name, 'en'))
}

const kebab = (name: string): string => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

/** Nombre de composants distincts d'un lot de relations `used_by`. */
export function countDistinctComponents (rels: ReadonlyArray<IUsedByRelation>): number {
    return distinctComponents(rels).length
}
