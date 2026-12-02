/**
 * catalog-tile.util.ts — taille des tuiles de la mosaïque (#1680). Pur : aucune lecture de base.
 *
 * Trois formats : carré (texte seul), horizontal (image à gauche : la famille ou les composants qui
 * l'utilisent), vertical (image en haut : les variantes). La mise en avant n'est pas un 4e format.
 */

import { API_TILE_MIN_COMPONENTS, COMPONENT_TILE_MIN_FAMILY, OWN_COMPONENT_NAME } from '../consts/catalog-tile.const'
import type { IApiTileInput, ICatalogComponentRef, ICatalogTileSize, IComponentTileInput, IUsedByRelation } from '../interfaces/catalog-tile.interface'

/**
 * Composants (v4) : horizontal 2×1 = aquarelle ET au moins 2 sous-composants ; vertical 1×2 = aquarelle et variantes
 * documentées, sans cette famille ; carré 1×1 = tout le reste. La mise en avant est un horizontal qui a aussi des variantes.
 */
export function componentTileSize ({ familyCount, previewVariantCount, hasWatercolor }: IComponentTileInput): ICatalogTileSize {
    const horizontal = hasWatercolor && familyCount >= COMPONENT_TILE_MIN_FAMILY
    const vertical = hasWatercolor && !horizontal && previewVariantCount > 0

    return {
        tileCols: horizontal ? 2 : 1,
        tileRows: vertical ? 2 : 1,
        highlight: horizontal && previewVariantCount > 0
    }
}

/** Listes API : carré, horizontal à partir de 3 composants distincts ; ni vertical ni mise en avant. */
export function apiTileSize ({ usedByComponentCount }: IApiTileInput): ICatalogTileSize {
    return { tileCols: usedByComponentCount >= API_TILE_MIN_COMPONENTS ? 2 : 1, tileRows: 1, highlight: false }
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
