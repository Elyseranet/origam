import type { IPluralFallback } from '~/interfaces/i18n.interface'
import type { TReferenceKind } from '~/types/api-reference.type'

/** Libellés de compte par catégorie (`catalog_index.count.<kind>.one|other`) : un nombre n'est jamais affiché seul. */
export const CATALOG_COUNT_FALLBACKS: Readonly<Record<TReferenceKind, IPluralFallback>> = {
    component: { one: '{count} component', other: '{count} components' },
    directive: { one: '{count} directive', other: '{count} directives' },
    composable: { one: '{count} composable', other: '{count} composables' },
    type: { one: '{count} type', other: '{count} types' },
    enum: { one: '{count} enum', other: '{count} enums' },
    interface: { one: '{count} interface', other: '{count} interfaces' },
    util: { one: '{count} util', other: '{count} utils' },
    const: { one: '{count} constant', other: '{count} constants' }
}

/** Replis des libellés chiffrés d'une tuile (`catalog_index.<clé>.one|other`). */
export const CATALOG_TILE_FALLBACKS: Readonly<Record<'values' | 'usedBy' | 'family' | 'variants', IPluralFallback>> = {
    values: { one: '{count} documented value', other: '{count} documented values' },
    usedBy: { one: 'used by {count} component', other: 'used by {count} components' },
    family: { one: '{count} sub-component', other: '{count} sub-components' },
    variants: { one: '{count} variant', other: '{count} variants' }
}
