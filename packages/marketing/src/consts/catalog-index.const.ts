import type { IPluralFallback } from '~/interfaces/i18n.interface'
import type { TReferenceKind } from '~/types/api-reference.type'

/** Au-delà, la navigation par ancres devient un mur de puces : elle est masquée (un menu « Aller à… » les remplace). */
export const CATALOG_INDEX_MAX_ANCHORS = 12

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

/** Puce de débordement d'une carte (« +3 autres »). */
export const CATALOG_MORE_FALLBACK: Readonly<IPluralFallback> = { one: '+{count} more', other: '+{count} more' }
