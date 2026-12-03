/**
 * catalog-category.util.ts — catégories de la mosaïque et lignes `doc_category` (#1680). Pur.
 */

import { CATALOG_API_CATEGORY_FAMILIES, CATALOG_COMMONS_FALLBACK, CATALOG_COMMONS_RULES, CATALOG_DERIVED_CATEGORY_KINDS } from '../consts/catalog-api-category.const'
import { CATALOG_CATEGORY_ICON_KEYWORDS, CATALOG_CATEGORY_ICON_OVERRIDES, CATALOG_CATEGORY_ORDER } from '../consts/catalog-category-meta.const'
import { CATALOG_CATEGORY_ICONS } from '../consts/catalog-icon.const'
import { COMPOSABLE_COMMONS_RULES, COMPOSABLE_DOMAIN_CATEGORIES, COMPOSABLE_FALLBACK_CATEGORY } from '../consts/composable-category.const'
import type { ICatalogCategoryRow } from '../interfaces/catalog-tile.interface'
import type { TReferenceKind } from '../types/api-reference.type'
import { catalogComponentIcon } from './catalog-icon.util'

/**
 * Segment de clé i18n (snake_case minuscule) d'une catégorie : « Form & Input » → `form_input`.
 * La casse n'est PAS découpée (`DatePicker` → `datepicker`) : `DatePicker` et `Date Picker`
 * coexistent dans les sources et doivent garder deux clés.
 */
export function categoryKeySegment (category: string): string {
    return category
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '')
}

/** Clé i18n du libellé d'une catégorie. */
export function categoryLabelKey (kind: string, category: string): string {
    return `catalog_categories.${ kind }.${ categoryKeySegment(category) }`
}

/** Slug (kebab-case) du composant qui porte le nom d'un domaine : `DataTable` → `data-table`. */
function domainSlug (domain: string): string {
    return domain.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
}

/** Composants identifiables par un nom `I<Composant>…` / `T<Composant>…`, du plus long au plus court (`BtnGroup` avant `Btn`). */
const componentNamesCache = new WeakMap<ReadonlyMap<string, string>, Array<[string, string]>>()

function componentNames (componentCategoryBySlug: ReadonlyMap<string, string>): Array<[string, string]> {
    let names = componentNamesCache.get(componentCategoryBySlug)

    if (!names) {
        names = [...componentCategoryBySlug].map(([slug, family]): [string, string] => [slug.replace(/(^|-)([a-z0-9])/g, (_, __, c: string) => c.toUpperCase()), family])
            .sort((a, b) => b[0].length - a[0].length)
        componentNamesCache.set(componentCategoryBySlug, names)
    }

    return names
}

/** Famille du composant qu'une entrée sert : par son nom (`IBadgeProps`, `TCardVariant`) ou par son unique composant utilisateur (`soleUser`, slug). */
function servedComponentFamily (row: { name: string; soleUser?: string | null }, componentCategoryBySlug: ReadonlyMap<string, string>): string | undefined {
    const rest = /^[IT](?:Origam)?([A-Z][A-Za-z0-9]*)$/.exec(row.name)?.[1]
    const named = rest ? componentNames(componentCategoryBySlug).find(([pascal]) => rest.startsWith(pascal) && (rest.length === pascal.length || /[A-Z0-9]/.test(rest[pascal.length]!)))?.[1] : undefined

    return named ?? (row.soleUser ? componentCategoryBySlug.get(row.soleUser) : undefined)
}

/** Famille curée d'une entrée d'une liste API : voir `catalog-api-category.const.ts` pour l'ordre des règles. */
function apiFamily (row: { name: string; category: string | null; soleUser?: string | null }, componentCategoryBySlug: ReadonlyMap<string, string>): string {
    const category = row.category ?? ''
    const served = servedComponentFamily(row, componentCategoryBySlug)

    if (served) return served
    if (CATALOG_CATEGORY_ORDER.includes(category)) return category

    const component = /^[A-Za-z0-9]+$/.test(category) ? componentCategoryBySlug.get(domainSlug(category)) : undefined

    return component
        ?? CATALOG_API_CATEGORY_FAMILIES[category]
        ?? CATALOG_COMMONS_RULES.find(r => r.pattern.test(row.name))?.category
        ?? CATALOG_COMMONS_FALLBACK
}

/**
 * Catégorie effective d'une entrée. Les composables et les listes API (types, enums, interfaces, consts, utils)
 * sont dérivées ; composants et directives gardent leur `category`. `componentCategoryBySlug` : catégorie de chaque composant, par slug.
 */
export function resolveEntryCategory (
    kind: string,
    row: { name: string; category: string | null; domain?: string | null; soleUser?: string | null },
    componentCategoryBySlug: ReadonlyMap<string, string>
): string {
    if (!CATALOG_DERIVED_CATEGORY_KINDS.includes(kind)) return row.category ?? ''
    if (kind !== 'composable') return row.category ? apiFamily(row, componentCategoryBySlug) : ''

    const domain = row.domain ?? ''

    if (domain && domain !== 'Commons') {
        return COMPOSABLE_DOMAIN_CATEGORIES[domain] ?? componentCategoryBySlug.get(domainSlug(domain)) ?? COMPOSABLE_FALLBACK_CATEGORY
    }

    return COMPOSABLE_COMMONS_RULES.find(r => r.pattern.test(row.name))?.category ?? COMPOSABLE_FALLBACK_CATEGORY
}

/** Icône aquarelle d'une catégorie : nom exact, composant homonyme, mot-clé, puis icône de la famille. */
export function categoryIcon (kind: TReferenceKind, category: string): string {
    const exact = CATALOG_CATEGORY_ICON_OVERRIDES[category]

    if (exact) return exact

    if (/^[A-Za-z0-9]+$/.test(category)) {
        const own = catalogComponentIcon(domainSlug(category))

        if (own) return own
    }

    return CATALOG_CATEGORY_ICON_KEYWORDS.find(([pattern]) => pattern.test(category))?.[1] ?? CATALOG_CATEGORY_ICONS[kind]
}

/** Lignes `doc_category` d'une famille : ordre curaté d'abord, puis alphabétique. */
export function buildCategoryRows (kind: TReferenceKind, categories: Iterable<string>): ICatalogCategoryRow[] {
    const rank = (c: string) => {
        const i = CATALOG_CATEGORY_ORDER.indexOf(c)

        return i === -1 ? Number.MAX_SAFE_INTEGER : i
    }
    const sorted = [...new Set(categories)]
        .filter(c => c !== '')
        .sort((a, b) => rank(a) - rank(b) || a.localeCompare(b, 'en'))

    return sorted.map((category, position) => ({
        kind,
        key: category,
        label_key: categoryLabelKey(kind, category),
        label_fallback: category,
        icon: categoryIcon(kind, category),
        position
    }))
}
