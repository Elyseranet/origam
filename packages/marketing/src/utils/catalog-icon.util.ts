import { CATALOG_COMPONENT_ICON_ALIASES, CATALOG_COMPONENT_ICONS, CATALOG_CATEGORY_ICONS } from '~/consts/catalog-icon.const'
import type { TReferenceKind } from '~/types/api-reference.type'

/** Classe d'icône (`og-…`) d'une entrée : l'icône propre du composant si le sprite l'a, sinon celle de sa catégorie. */
export function catalogIcon (kind: TReferenceKind, slug?: string): string {
    if (kind === 'component' && slug) {
        const name = CATALOG_COMPONENT_ICON_ALIASES[slug] ?? slug

        if (CATALOG_COMPONENT_ICONS.has(name)) return `og-c-${ name }`
    }

    return CATALOG_CATEGORY_ICONS[kind]
}
