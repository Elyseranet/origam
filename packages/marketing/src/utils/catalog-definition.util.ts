import type { IPluralFallback } from '../interfaces/i18n.interface'

type TTranslateFn = (key: string, fallback?: string, named?: Record<string, unknown>) => string
type TPluralFn = (key: string, count: number, fallback: IPluralFallback, named?: Record<string, string | number>) => string

/** Champs de fiche dont la phrase de définition a besoin (tous présents dans les I*Doc). */
export interface ICatalogDefinitionSource {
    name: string
    values?: readonly unknown[]
    props?: readonly unknown[]
    extends?: readonly string[]
    usedBy?: readonly unknown[]
}

const fill = (text: string, named: Record<string, string | number>) =>
    Object.entries(named).reduce((out, [key, value]) => out.replaceAll(`{${ key }}`, String(value)), text)

/**
 * « Qu'est-ce que c'est ? » en une ou deux phrases (§5.2-A), composées
 * UNIQUEMENT à partir des données de la fiche (nombre de valeurs, de
 * propriétés, parents, références) — rien n'est supposé.
 */
export function catalogDefinitionSummary (kind: 'type' | 'enum' | 'interface' | 'const', doc: ICatalogDefinitionSource, t: TTranslateFn, tn: TPluralFn): string {
    const name = doc.name
    const values = doc.values?.length ?? 0
    const parts: string[] = []

    if (kind === 'type') {
        parts.push(values > 0
            ? tn('catalog_fiche.definition.type_union', values, { one: '{name} is a union type: it accepts {count} value, listed below.', other: '{name} is a union type: it accepts one of {count} values, listed below.' }, { name })
            : fill(t('catalog_fiche.definition.type_alias', '{name} is a type alias.', { name }), { name }))
    } else if (kind === 'enum') {
        parts.push(tn('catalog_fiche.definition.enum', values, { one: '{name} is an enum with {count} member.', other: '{name} is an enum with {count} members.' }, { name }))
    } else if (kind === 'interface') {
        parts.push(tn('catalog_fiche.definition.interface', doc.props?.length ?? 0, { one: '{name} is an interface with {count} property of its own.', other: '{name} is an interface with {count} properties of its own.' }, { name }))

        if (doc.extends?.length) {
            const list = doc.extends.join(', ')
            parts.push(fill(t('catalog_fiche.definition.extends', 'It extends {list}.', { list }), { list }))
        }
    } else {
        parts.push(values > 0
            ? tn('catalog_fiche.definition.const_values', values, { one: '{name} is a constant holding {count} entry.', other: '{name} is a constant holding {count} entries.' }, { name })
            : fill(t('catalog_fiche.definition.const', '{name} is a constant.', { name }), { name }))
    }

    const usedBy = doc.usedBy?.length ?? 0

    if (usedBy > 0) {
        parts.push(tn('catalog_fiche.definition.used_by', usedBy, { one: '{count} reference in the library uses it.', other: '{count} references in the library use it.' }))
    }

    return parts.join(' ')
}
