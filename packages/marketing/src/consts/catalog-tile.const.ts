import type { ICatalogAirTile } from '../interfaces/catalog-air.interface'
import type { TCatalogCapability, TCatalogPastel } from '../types/catalog-tile.type'

/** Capacités exposées en tags, dans l'ordre d'affichage, avec leur clé i18n. */
export const CATALOG_CAPABILITIES: ReadonlyArray<{ key: TCatalogCapability; labelKey: string; labelFallback: string }> = [
    { key: 'events', labelKey: 'catalog_tags.capability_events', labelFallback: 'Events' },
    { key: 'keyboard', labelKey: 'catalog_tags.capability_keyboard', labelFallback: 'Keyboard' },
    { key: 'tokens', labelKey: 'catalog_tags.capability_tokens', labelFallback: 'Tokens' }
]

/** Familles dont l'API expose `used_by` et des valeurs documentées. */
export const CATALOG_MEASURED_KINDS: ReadonlySet<string> = new Set(['const', 'enum', 'interface', 'type'])

/** Nom d'un composant du DS dans un `used_by` sans `to_kind` (constantes). */
export const OWN_COMPONENT_NAME = /^Origam[A-Z]/

/** Aperçus de variantes exposés par entrée de liste. */
export const CATALOG_PREVIEW_LIMIT = 4

/** Valeurs documentées exposées par entrée de liste. */
export const CATALOG_VALUES_LIMIT = 12

/** Pastel de la carte mise en avant, par catégorie de composant ; les catégories hors table prennent `CATALOG_PASTEL_FALLBACK`. */
export const CATALOG_CATEGORY_PASTEL: Readonly<Record<string, TCatalogPastel>> = {
    'Form & Input': 'sakura',
    'Data Display': 'lavande',
    'Data Visualization': 'lavande',
    'Typography': 'lavande',
    'Navigation': 'ciel',
    'Media': 'ciel',
    'Feedback & Status': 'abricot',
    'Layout & Structure': 'matcha',
    'Surface': 'matcha',
    'Overlay & Surface': 'matcha',
    'Utilities & Providers': 'matcha'
}

export const CATALOG_PASTEL_FALLBACK: TCatalogPastel = 'lavande'

/** Le décor d'une tuile mise en avant : la tuile d'air T1 (branche de cerisier) en lavande, réutilisée telle quelle derrière le contenu. */
export const CATALOG_FEATURED_AIR: ICatalogAirTile = { rank: 0, row: 0, col: 0, cols: 2, texture: 0, pastel: 'lavande', pastelCompact: 'lavande' }
