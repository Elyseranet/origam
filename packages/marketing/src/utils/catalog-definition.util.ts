import type { ICatalogFact } from '../interfaces/catalog-definition.interface'
import type { IPluralFallback } from '../interfaces/i18n.interface'

type TTranslateFn = (key: string, fallback?: string, named?: Record<string, unknown>) => string
type TPluralFn = (key: string, count: number, fallback: IPluralFallback, named?: Record<string, string | number>) => string

/** Champs de fiche dont les faits ont besoin (tous présents dans les I*Doc). */
export interface ICatalogDefinitionSource {
    values?: readonly unknown[]
    props?: readonly unknown[]
    extends?: readonly string[]
    usedBy?: readonly unknown[]
    importStatement?: string | null
}

const NATURE_FALLBACK = { type: 'Type', enum: 'Enum', interface: 'Interface', const: 'Constant' } as const

/**
 * Les faits de la fiche d'identité (§5.2-A) : nature, nombre de valeurs (ou de
 * propriétés), références, sous-chemin d'import. Tous lus dans les données de
 * la fiche — rien n'est supposé, un fait sans donnée est omis.
 */
export function catalogDefinitionFacts (kind: keyof typeof NATURE_FALLBACK, doc: ICatalogDefinitionSource, t: TTranslateFn, tn: TPluralFn): ICatalogFact[] {
    const facts: ICatalogFact[] = [{ label: t('catalog_fiche.facts.nature', 'Kind'), value: t(`catalog_fiche.facts.nature_${ kind }`, NATURE_FALLBACK[kind]) }]

    const values = doc.values?.length ?? 0
    const props = doc.props?.length ?? 0

    if (kind === 'interface') {
        facts.push({ label: t('catalog_fiche.facts.properties', 'Properties'), value: tn('catalog_fiche.facts.properties_count', props, { one: '{count} own property', other: '{count} own properties' }) })

        if (doc.extends?.length) facts.push({ label: t('catalog_fiche.facts.extends', 'Extends'), value: tn('catalog_fiche.facts.extends_count', doc.extends.length, { one: '{count} interface', other: '{count} interfaces' }) })
    } else if (values > 0) {
        facts.push({ label: t('catalog_fiche.facts.values', 'Values'), value: tn('catalog_fiche.facts.values_count', values, { one: '{count} value', other: '{count} values' }) })
    }

    facts.push({ label: t('catalog_fiche.facts.used_by', 'Used by'), value: tn('catalog_fiche.facts.used_by_count', doc.usedBy?.length ?? 0, { one: '{count} reference', other: '{count} references' }) })

    const subpath = /from '([^']+)'/.exec(doc.importStatement ?? '')?.[1]

    if (subpath) facts.push({ label: t('catalog_fiche.facts.import', 'Import'), value: subpath, code: true })

    return facts
}
