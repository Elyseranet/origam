/**
 * reference-mappers.ts — pure DB-row → *Doc / *Entry interface transformers.
 *
 * No database calls — only data reshaping. Each mapper accepts the raw TypeORM
 * entity objects (snake_case property names matching the entity column keys)
 * and pre-fetched child collections ordered by `position`.
 *
 * Import paths to src/interfaces use relative paths because this util is also bundled by Nitro, where
   the `~` alias resolves to the Nuxt project root in server context, not to src/.
 */

import type {
    IComponentDoc,
    IComponentEntry,
    IComponentExample,
    IComponentFamilyMember,
    IComponentRelated,
} from '../interfaces/components-catalog.interface'
import type {
    IComposableDoc,
    IComposableEntry,
    IComposableExample,
    IComposableSymbol,
} from '../interfaces/composables-catalog.interface'
import type {
    IConstDoc,
    IConstEntry,
    IConstUsedByEntry,
    IConstExample,
} from '../interfaces/consts-catalog.interface'
import type {
    IDirectiveDoc,
    IDirectiveExample,
} from '../interfaces/directive-doc.interface'
import type {
    IEnumDoc,
    IEnumEntry,
    IEnumUsedByEntry,
    IEnumExample,
} from '../interfaces/enums-catalog.interface'
import type {
    IInterfaceDoc,
    IInterfaceEntry,
    IInterfaceUsedByEntry,
    IInterfaceExample,
} from '../interfaces/interfaces-catalog.interface'
import type {
    ITypeDoc,
    ITypeEntry,
    ITypeUsedByEntry,
    ITypeExample,
} from '../interfaces/types-catalog.interface'
import type {
    IUtilDoc,
    IUtilEntry,
    IUtilExample,
} from '../interfaces/utils-catalog.interface'
import type { IComponentChildren, IComposableChildren, IConstChildren, IDirectiveChildren, IEnumChildren, IInterfaceChildren, ITypeChildren, IUtilChildren } from '../interfaces/reference-mappers.interface'
import type { IReferenceRow } from '../interfaces/reference-row.interface'
import type { TDescriptionsBySlug } from '../types/api-reference.type'
import type { TLocaleCode } from '../types/i18n.type'
import { enumMemberValues } from './enum-member-values.util'

// ─── Shared child-row mappers ──────────────────────────────────────────────

// ─── Row mappers — all 16 pre-unification shapes collapse to IReferenceRow ──
//
// Every row table across the reference pages (props/emits/slots/exposed/
// cssVars/token-excerpt, composable params/returns, directive args/
// modifiers, util params/return, interface props, type/enum/const members)
// is "a label, an optional type, an optional value, an optional required
// flag, and a description" — see reference-row.interface.ts's header for
// the full before/after field-list table. These mappers read the exact same
// DB columns (`row.name`, `row.type_label`, `row.default_value`, …) they
// always did; only the OUTPUT field names changed.

function mapPropRow (row: any): IReferenceRow {
    return {
        label: row.name,
        type: {
            label: row.type_label ?? row.name,
            slug: row.type_slug ?? '',
            kind: (row.type_kind ?? 'primitive') as 'primitive' | 'type' | 'enum',
        },
        declaredIn: row.declared_in ?? undefined,
        value: row.default_value ?? '',
        descriptionKey: row.description_key ?? '',
        descriptionFallback: row.description_fallback ?? '',
        required: row.required ?? false,
    }
}

function mapEmitRow (row: any): IReferenceRow {
    return {
        label: row.event,
        type: {
            label: row.payload_label ?? 'void',
            slug: row.payload_slug ?? '',
            kind: (row.payload_kind ?? 'primitive') as 'primitive' | 'type' | 'enum',
        },
        descriptionKey: row.description_key ?? '',
        descriptionFallback: row.description_fallback ?? '',
    }
}

function mapSlotRow (row: any): IReferenceRow {
    return {
        label: row.slot,
        value: row.slot_props ?? '',
        descriptionKey: row.description_key ?? '',
        descriptionFallback: row.description_fallback ?? '',
    }
}

/**
 * Les blocs `kind_extra` (exposed / cssVars / tokens) sont stockés sous leur
 * forme d'origine — `name`, `defaultValue`, `tokenPath` — et non en
 * `IReferenceRow`. Passés tels quels, `RowList` lisait `label` / `value`
 * vides : une ligne « exposed » ne montrait que son type, une variable CSS
 * que sa description (§4.4 / §4.5 / §4.6). `label` déjà posé est respecté.
 */
export function mapExposedRow (row: any): IReferenceRow {
    return {
        label: row.label ?? row.name ?? '',
        type: row.type ?? undefined,
        descriptionKey: row.descriptionKey ?? '',
        descriptionFallback: row.descriptionFallback ?? '',
    }
}

export function mapCssVarRow (row: any): IReferenceRow {
    return {
        label: row.label ?? row.name ?? '',
        value: row.value ?? row.defaultValue ?? '',
        descriptionKey: row.descriptionKey ?? '',
        descriptionFallback: row.descriptionFallback ?? '',
    }
}

/** Une ligne de jeton : chemin, valeur par défaut, utilité. Le type CSS (`color`, `dimension`) n'est pas repris : il n'aide pas à choisir quoi surcharger. */
export function mapTokenRow (row: any): IReferenceRow {
    return {
        label: row.label ?? row.tokenPath ?? '',
        value: row.value ?? '',
        descriptionKey: row.descriptionKey ?? '',
        descriptionFallback: row.descriptionFallback ?? '',
    }
}

/**
 * Jamais de lien de type mort (§4.2) : une référence `type` / `enum` dont aucune
 * page n'existe (`known` = ensemble `kind:slug` des entrées vivantes) redevient
 * un type affiché sans lien. Mesuré sur le seed : `TColor` slugué `t-color`
 * (la page est `color`), `RouteLocationRaw` (type de vue-router, sans page).
 */
export function dropDeadTypeRef<T extends Record<string, any>> (row: T, kindKey: keyof T, slugKey: keyof T, known: ReadonlySet<string>): T {
    const kind = row[kindKey]
    const slug = row[slugKey]

    if ((kind === 'type' || kind === 'enum') && slug && !known.has(`${ kind }:${ slug }`)) {
        return { ...row, [kindKey]: 'primitive', [slugKey]: '' }
    }

    return row
}

function mapComponentExample (row: any): IComponentExample {
    return {
        titleKey: row.title_key ?? '',
        titleFallback: row.title_fallback ?? '',
        code: row.code ?? '',
        lang: row.lang ?? 'vue',
    }
}

function mapComposableParam (row: any): IReferenceRow {
    return {
        label: row.name,
        type: row.type ?? 'unknown',
        required: row.required ?? false,
        value: row.default_value ?? undefined,
        descriptionKey: row.description_key ?? '',
        descriptionFallback: row.description_fallback ?? '',
    }
}

function mapComposableReturn (row: any): IReferenceRow {
    return {
        label: row.name ?? '',
        type: row.type ?? 'unknown',
        descriptionKey: row.description_key ?? '',
        descriptionFallback: row.description_fallback ?? '',
    }
}

function mapUtilParam (row: any): IReferenceRow {
    return {
        label: row.name,
        type: row.type ?? 'unknown',
        required: row.required ?? false,
        value: row.default_value ?? undefined,
        descriptionKey: row.description_key ?? '',
        descriptionFallback: row.description_fallback ?? '',
    }
}

function mapUtilReturn (row: any): IReferenceRow {
    return {
        label: row.name ?? '',
        type: row.type ?? 'void',
        descriptionKey: row.description_key ?? '',
        descriptionFallback: row.description_fallback ?? '',
    }
}

function mapEnumValue (row: any, memberValues: Record<string, string> = {}): IReferenceRow {
    return {
        label: row.value,
        value: memberValues[String(row.value).split('.').pop() ?? ''],
        descriptionKey: row.description_key ?? '',
        descriptionFallback: row.description_fallback ?? '',
    }
}

/**
 * `required` is the INVERSE of the legacy `optional` column — the DB column
 * is still named `optional` (shared `doc_prop` table), only the TS-facing
 * row shape changed from "optional: boolean" to the RowList-wide
 * "required: boolean" (RowList renders a `required` badge, never an
 * `optional` one — there is nothing to invert on the template side).
 */
function mapInterfacePropRow (row: any): IReferenceRow {
    return {
        label: row.name,
        type: row.type_label ?? 'unknown',
        required: row.optional === false,
        value: row.default_value ?? undefined,
        // No descriptionKey: IInterfacePropRow never carried one — this
        // table has always rendered descriptionFallback unresolved.
        descriptionFallback: row.description_fallback ?? '',
    }
}

function mapDirectiveArg (row: any): IReferenceRow {
    return {
        label: row.name,
        type: row.type ?? 'unknown',
        descriptionKey: row.description_key ?? '',
        descriptionFallback: row.description_fallback ?? '',
        required: row.required ?? false,
    }
}

function mapDirectiveModifier (row: any): IReferenceRow {
    return {
        label: row.name,
        descriptionKey: row.description_key ?? '',
        descriptionFallback: row.description_fallback ?? '',
    }
}

// ─── Catalog entry mappers ─────────────────────────────────────────────────
//
// Every exported mapper below accepts a trailing `_locale?: TLocaleCode`
// parameter (ADR #325, task 3 — locale transport only). It reaches this
// module so task 4 (locale-aware descriptionFallback resolution via the
// doc_translation table) has it available at the call site without another
// signature change. It is intentionally UNUSED here (underscore-prefixed
// per the lint no-unused-vars rule) — resolving the translated value is
// task 4's responsibility, not this ticket's.

export function mapComponentEntry (
    row: any,
    family: IComponentFamilyMember[] = [],
    _locale?: TLocaleCode,
): IComponentEntry {
    return {
        slug: row.slug,
        name: row.name,
        icon: row.icon ?? '',
        descriptionKey: row.description_key ?? '',
        descriptionFallback: row.description_fallback ?? '',
        category: row.category ?? '',
        family,
        parentSlug: row.parent_slug ?? undefined,
    }
}

export function mapComposableEntry (row: any, related: string[] = [], _locale?: TLocaleCode): IComposableEntry {
    return {
        slug: row.slug,
        name: row.name,
        icon: row.icon ?? '',
        descriptionKey: row.description_key ?? '',
        descriptionFallback: row.description_fallback ?? '',
        domain: row.domain ?? '',
        related,
    }
}

export function mapConstEntry (row: any, _locale?: TLocaleCode): IConstEntry {
    return {
        slug: row.slug,
        name: row.name,
        icon: row.icon ?? '',
        category: row.category ?? '',
        descriptionKey: row.description_key ?? '',
        descriptionFallback: row.description_fallback ?? '',
    }
}

export function mapEnumEntry (row: any, _locale?: TLocaleCode): IEnumEntry {
    return {
        slug: row.slug,
        name: row.name,
        icon: row.icon ?? '',
        category: row.category ?? '',
        descriptionKey: row.description_key ?? '',
        descriptionFallback: row.description_fallback ?? '',
    }
}

export function mapInterfaceEntry (row: any, _locale?: TLocaleCode): IInterfaceEntry {
    return {
        slug: row.slug,
        name: row.name,
        icon: row.icon ?? '',
        category: row.category ?? '',
        descriptionKey: row.description_key ?? '',
        descriptionFallback: row.description_fallback ?? '',
    }
}

export function mapTypeEntry (row: any, _locale?: TLocaleCode): ITypeEntry {
    return {
        slug: row.slug,
        name: row.name,
        icon: row.icon ?? '',
        kind: ((row.kind_extra as any)?.typeKind ?? 'type') as 'type' | 'enum',
        category: row.category ?? '',
        descriptionKey: row.description_key ?? '',
        descriptionFallback: row.description_fallback ?? '',
    }
}

export function mapUtilEntry (row: any, related: string[] = [], _locale?: TLocaleCode): IUtilEntry {
    return {
        slug: row.slug,
        name: row.name,
        icon: row.icon ?? '',
        descriptionKey: row.description_key ?? '',
        descriptionFallback: row.description_fallback ?? '',
        category: row.category ?? '',
        related,
    }
}

/** Directive catalog — lightweight form for the index page. */
export function mapDirectiveCatalogEntry (row: any, _locale?: TLocaleCode): {
    slug: string
    name: string
    icon: string
    category: string
    descriptionKey: string
    descriptionFallback: string
} {
    return {
        slug: row.slug,
        name: row.name,
        icon: row.icon ?? '',
        category: row.category ?? 'Directive',
        descriptionKey: row.description_key ?? '',
        descriptionFallback: row.description_fallback ?? '',
    }
}

// ─── Children type bundles (accepted by the full-doc mappers) ─────────────

function pickDesc (rel: any, descMap: TDescriptionsBySlug, slug: string) {
    const fromMap = descMap.get(slug)
    return {
        descriptionKey: rel.description_key || fromMap?.description_key || '',
        descriptionFallback: rel.description_fallback || fromMap?.description_fallback || '',
    }
}

export function mapComponentDoc (entry: any, ch: IComponentChildren, _locale?: TLocaleCode): IComponentDoc {
    const kindExtra = (entry.kind_extra ?? {}) as Record<string, unknown>

    const familyRels = ch.relations.filter((r: any) => r.rel_type === 'family')
    const relatedRels = ch.relations.filter((r: any) => r.rel_type === 'related')

    const family: IComponentFamilyMember[] = familyRels.map((r: any) => ({
        slug: r.to_slug ?? '',
        name: r.to_name ?? '',
        ...pickDesc(r, ch.descriptionsBySlug, r.to_slug ?? ''),
    }))

    const related: IComponentRelated[] = relatedRels.map((r: any) => ({
        slug: r.to_slug ?? '',
        name: r.to_name ?? '',
        kind: (r.to_kind ?? 'component') as 'component' | 'directive',
        ...pickDesc(r, ch.descriptionsBySlug, r.to_slug ?? ''),
    }))

    return {
        slug: entry.slug,
        name: entry.name,
        tag: entry.tag ?? `origam-${entry.slug}`,
        icon: entry.icon ?? '',
        descriptionKey: entry.description_key ?? '',
        descriptionFallback: entry.description_fallback ?? '',
        category: entry.category ?? '',
        packageNote: entry.package_note ?? undefined,
        props: ch.props.map(mapPropRow),
        emits: ch.emits.map(mapEmitRow),
        slots: ch.slots.map(mapSlotRow),
        examples: ch.examples.map(mapComponentExample),
        family,
        related: related.length > 0 ? related : undefined,
        parentSlug: entry.parent_slug ?? undefined,
        // Rich blocks stored in kind_extra: anatomy / a11y / playground pass through; rows are normalised above.
        anatomy: kindExtra.anatomy as IComponentDoc['anatomy'],
        cssVars: Array.isArray(kindExtra.cssVars) ? kindExtra.cssVars.map(mapCssVarRow) : undefined,
        exposed: Array.isArray(kindExtra.exposed) ? kindExtra.exposed.map(mapExposedRow) : undefined,
        composable: kindExtra.composable as IComponentDoc['composable'],
        a11y: kindExtra.a11y as IComponentDoc['a11y'],
        tokens: kindExtra.tokens?.excerpt ? { ...kindExtra.tokens, excerpt: kindExtra.tokens.excerpt.map(mapTokenRow) } : kindExtra.tokens as IComponentDoc['tokens'],
        playground: kindExtra.playground as IComponentDoc['playground'],
        previewVariants: kindExtra.previewVariants as IComponentDoc['previewVariants'],
    }
}

export function mapComposableDoc (entry: any, ch: IComposableChildren, _locale?: TLocaleCode): IComposableDoc {
    const kindExtra = (entry.kind_extra ?? {}) as Record<string, unknown>
    const relatedRels = ch.relations.filter((r: any) => r.rel_type === 'related')

    return {
        slug: entry.slug,
        name: entry.name,
        domain: entry.domain ?? '',
        icon: entry.icon ?? '',
        descriptionKey: entry.description_key ?? '',
        descriptionFallback: entry.description_fallback ?? '',
        signature: entry.signature ?? '',
        params: ch.params.map(mapComposableParam),
        returns: ch.returns.map(mapComposableReturn),
        sourceFile: entry.source_file ?? undefined,
        examples: ch.examples.map((r: any): IComposableExample => ({
            titleKey: r.title_key ?? '',
            titleFallback: r.title_fallback ?? '',
            code: r.code ?? '',
            lang: r.lang ?? 'ts',
        })),
        related: relatedRels.map((r: any) => r.to_slug ?? '').filter(Boolean),
        usedBy: ch.relations.filter((r: any) => r.rel_type === 'used_by').map((r: any): IInterfaceUsedByEntry => ({
            slug: r.to_slug ?? '',
            name: r.to_name ?? '',
            kind: (r.to_kind ?? 'component') as 'component' | 'composable',
        })),
        consumedInterfaces: (kindExtra.consumedInterfaces as string[] | undefined) ?? undefined,
        symbols: Array.isArray(kindExtra.symbols) ? kindExtra.symbols.map(mapComposableSymbol) : undefined,
        noteKey: entry.note_key ?? undefined,
        noteFallback: entry.note_fallback ?? undefined,
    }
}

/** A symbol of `kind_extra.symbols` — stored with the column names of the child tables, so the row mappers are reused. */
function mapComposableSymbol (s: any): IComposableSymbol {
    return {
        name: s.name,
        signature: s.signature ?? '',
        description: s.description ?? '',
        params: (s.params ?? []).map(mapComposableParam),
        returns: (s.returns ?? []).map(mapComposableReturn),
        examples: (s.examples ?? []).map((e: any): IComposableExample => ({
            titleKey: '',
            titleFallback: e.title ?? '',
            code: e.code ?? '',
            lang: e.lang ?? 'ts',
        })),
        usedBy: (s.usedBy ?? []).map((r: any): IInterfaceUsedByEntry => ({
            slug: r.slug ?? '',
            name: r.name ?? '',
            kind: (r.kind ?? 'component') as 'component' | 'composable',
        })),
    }
}

export function mapConstDoc (entry: any, ch: IConstChildren, _locale?: TLocaleCode): IConstDoc {
    const usedByRels = ch.relations.filter((r: any) => r.rel_type === 'used_by')

    return {
        slug: entry.slug,
        name: entry.name,
        category: entry.category ?? '',
        descriptionKey: entry.description_key ?? '',
        descriptionFallback: entry.description_fallback ?? '',
        definition: entry.definition ?? '',
        value: entry.value ?? undefined,
        values: ch.values.length > 0
            ? ch.values.map((r: any): IReferenceRow => ({
                label: r.value,
                descriptionKey: r.description_key ?? '',
                descriptionFallback: r.description_fallback ?? '',
            }))
            : undefined,
        usedBy: usedByRels.map((r: any): IConstUsedByEntry => ({
            name: r.to_name ?? '',
            slug: r.to_slug ?? undefined,
        })),
        sourceFile: entry.source_file ?? undefined,
        examples: ch.examples.length > 0
            ? ch.examples.map((r: any): IConstExample => ({
                titleKey: r.title_key ?? '',
                titleFallback: r.title_fallback ?? '',
                code: r.code ?? '',
                lang: r.lang ?? 'ts',
            }))
            : undefined,
    }
}

export function mapDirectiveDoc (entry: any, ch: IDirectiveChildren, _locale?: TLocaleCode): IDirectiveDoc {
    const kindExtra = (entry.kind_extra ?? {}) as Record<string, unknown>
    const relatedRels = ch.relations.filter((r: any) => r.rel_type === 'related')

    const related: IComponentRelated[] = relatedRels.map((r: any) => ({
        slug: r.to_slug ?? '',
        name: r.to_name ?? '',
        kind: (r.to_kind ?? 'component') as 'component' | 'directive',
        ...pickDesc(r, ch.descriptionsBySlug, r.to_slug ?? ''),
    }))

    return {
        slug: entry.slug,
        name: entry.name,
        icon: entry.icon ?? '',
        category: entry.category ?? 'Directive',
        descriptionKey: entry.description_key ?? '',
        descriptionFallback: entry.description_fallback ?? '',
        signatureSummary: (kindExtra.signatureSummary as string | undefined) ?? '',
        signatureCode: entry.signature ?? '',
        signatureLang: (kindExtra.signatureLang as string | undefined) ?? 'ts',
        args: ch.args.length > 0 ? ch.args.map(mapDirectiveArg) : undefined,
        modifiers: ch.modifiers.length > 0 ? ch.modifiers.map(mapDirectiveModifier) : undefined,
        examples: ch.examples.map((r: any): IDirectiveExample => ({
            titleKey: r.title_key ?? '',
            titleFallback: r.title_fallback ?? '',
            code: r.code ?? '',
            lang: r.lang ?? 'vue',
        })),
        related: related.length > 0 ? related : undefined,
        noteKey: entry.note_key ?? undefined,
        noteFallback: entry.note_fallback ?? undefined,
    }
}

export function mapEnumDoc (entry: any, ch: IEnumChildren, _locale?: TLocaleCode): IEnumDoc {
    const usedByRels = ch.relations.filter((r: any) => r.rel_type === 'used_by')

    return {
        slug: entry.slug,
        name: entry.name,
        definition: entry.definition ?? '',
        category: entry.category ?? '',
        descriptionKey: entry.description_key ?? '',
        descriptionFallback: entry.description_fallback ?? '',
        values: ch.values.map((r: any) => mapEnumValue(r, enumMemberValues(entry.definition ?? ''))),
        usedBy: usedByRels.map((r: any): IEnumUsedByEntry => ({
            slug: r.to_slug ?? '',
            name: r.to_name ?? '',
            propName: r.prop_name ?? '',
        })),
        sourceFile: entry.source_file ?? undefined,
        examples: ch.examples.length > 0
            ? ch.examples.map((r: any): IEnumExample => ({
                titleKey: r.title_key ?? '',
                titleFallback: r.title_fallback ?? '',
                code: r.code ?? '',
                lang: r.lang ?? 'ts',
            }))
            : undefined,
    }
}

export function mapInterfaceDoc (entry: any, ch: IInterfaceChildren, _locale?: TLocaleCode): IInterfaceDoc {
    const extendsRels = ch.relations.filter((r: any) => r.rel_type === 'extends')
    const usedByRels = ch.relations.filter((r: any) => r.rel_type === 'used_by')

    return {
        slug: entry.slug,
        name: entry.name,
        definition: entry.definition ?? '',
        category: entry.category ?? '',
        descriptionKey: entry.description_key ?? '',
        descriptionFallback: entry.description_fallback ?? '',
        extends: extendsRels.map((r: any) => r.to_name ?? '').filter(Boolean),
        props: ch.props.map(mapInterfacePropRow),
        usedBy: usedByRels.map((r: any): IInterfaceUsedByEntry => ({
            slug: r.to_slug ?? '',
            name: r.to_name ?? '',
            kind: (r.to_kind ?? 'component') as 'component' | 'composable',
        })),
        sourceFile: entry.source_file ?? undefined,
        examples: ch.examples.length > 0
            ? ch.examples.map((r: any): IInterfaceExample => ({
                titleKey: r.title_key ?? '',
                titleFallback: r.title_fallback ?? '',
                code: r.code ?? '',
                lang: r.lang ?? 'ts',
            }))
            : undefined,
    }
}

export function mapTypeDoc (entry: any, ch: ITypeChildren, _locale?: TLocaleCode): ITypeDoc {
    const kindExtra = (entry.kind_extra ?? {}) as Record<string, unknown>
    const usedByRels = ch.relations.filter((r: any) => r.rel_type === 'used_by')

    return {
        slug: entry.slug,
        name: entry.name,
        kind: ((kindExtra.typeKind as string | undefined) ?? 'type') as 'type' | 'enum',
        definition: entry.definition ?? '',
        category: entry.category ?? '',
        descriptionKey: entry.description_key ?? '',
        descriptionFallback: entry.description_fallback ?? '',
        values: ch.values.map((r: any): IReferenceRow => ({
            label: r.value,
            descriptionKey: r.description_key ?? '',
            descriptionFallback: r.description_fallback ?? '',
        })),
        usedBy: usedByRels.map((r: any): ITypeUsedByEntry => ({
            slug: r.to_slug ?? '',
            name: r.to_name ?? '',
            propName: r.prop_name ?? '',
        })),
        sourceFile: entry.source_file ?? undefined,
        examples: ch.examples.length > 0
            ? ch.examples.map((r: any): ITypeExample => ({
                titleKey: r.title_key ?? '',
                titleFallback: r.title_fallback ?? '',
                code: r.code ?? '',
                lang: r.lang ?? 'ts',
            }))
            : undefined,
    }
}

export function mapUtilDoc (entry: any, ch: IUtilChildren, _locale?: TLocaleCode): IUtilDoc {
    const relatedRels = ch.relations.filter((r: any) => r.rel_type === 'related')
    const returnRow = ch.returns[0]

    return {
        slug: entry.slug,
        name: entry.name,
        category: entry.category ?? '',
        icon: entry.icon ?? '',
        descriptionKey: entry.description_key ?? '',
        descriptionFallback: entry.description_fallback ?? '',
        signature: entry.signature ?? '',
        params: ch.params.map(mapUtilParam),
        returns: returnRow
            ? mapUtilReturn(returnRow)
            : { label: '', type: 'void', descriptionKey: '', descriptionFallback: '' },
        sourceFile: entry.source_file ?? '',
        examples: ch.examples.map((r: any): IUtilExample => ({
            titleKey: r.title_key ?? '',
            titleFallback: r.title_fallback ?? '',
            code: r.code ?? '',
            lang: r.lang ?? 'ts',
        })),
        related: relatedRels.map((r: any) => r.to_slug ?? '').filter(Boolean),
        noteKey: entry.note_key ?? undefined,
        noteFallback: entry.note_fallback ?? undefined,
    }
}
