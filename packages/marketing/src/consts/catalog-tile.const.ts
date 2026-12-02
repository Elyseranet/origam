import type { TCatalogCapability } from '../types/catalog-tile.type'

/** Composants : largeur 2 à partir de ce nombre de sous-composants (`parent_slug`). */
export const COMPONENT_TILE_MIN_FAMILY = 2

/** Listes API : largeur 2 à partir de ce nombre de composants DISTINCTS qui utilisent l'entrée. */
export const API_TILE_MIN_COMPONENTS = 3

/** Listes API : hauteur 2 à partir de ce nombre de valeurs documentées (`doc_value`). */
export const API_TILE_MIN_VALUES = 4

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

/**
 * Un aperçu qui porte l'une de ces props charge un média (`src`) : le fichier n'existe pas dans le site (404),
 * ce n'est pas un aperçu. Vaut pour Audio et Video.
 */
export const PREVIEW_MEDIA_PROPS: ReadonlyArray<string> = ['src']

/**
 * Composants dont les variantes ne se rendent pas dans une tuile avec les seules props de la base (mesuré au
 * navigateur sur les 34 tuiles hautes) : `bracket` exige `rounds`, un tableau de manches que `previewVariants`
 * (props scalaires) ne peut pas porter ; `bottom-nav` est en `position: fixed` (il sort de la tuile, collé au bas de
 * la fenêtre) ; `expansion-panel` exige son parent `expansion-panels` et ne rend rien seul.
 */
export const PREVIEW_UNRENDERABLE_COMPONENTS: ReadonlySet<string> = new Set(['bracket', 'bottom-nav', 'expansion-panel'])

/** Aperçus de variantes exposés par entrée de liste. */
export const CATALOG_PREVIEW_LIMIT = 4

/** Valeurs documentées exposées par entrée de liste. */
export const CATALOG_VALUES_LIMIT = 12
