import { CATALOG_COMPONENT_ICON_ALIASES, CATALOG_COMPONENT_ICONS, CATALOG_CATEGORY_ICONS } from '../consts/catalog-icon.const'
import type { TReferenceKind } from '../types/api-reference.type'

/** Icône `og-c-*` d'un composant (alias résolus), ou `null` si le sprite ne l'a pas. */
export function catalogComponentIcon (slug: string): string | null {
    const name = CATALOG_COMPONENT_ICON_ALIASES[slug] ?? slug

    return CATALOG_COMPONENT_ICONS.has(name) ? `og-c-${ name }` : null
}

/** Classe d'icône (`og-…`) d'une entrée : l'icône propre du composant si le sprite l'a, sinon celle de sa catégorie. */
export function catalogIcon (kind: TReferenceKind, slug?: string): string {
    return (kind === 'component' && slug ? catalogComponentIcon(slug) : null) ?? CATALOG_CATEGORY_ICONS[kind]
}
