/**
 * reference-row.util.ts — helpers over `IReferenceRow`, the row shape shared
 * by every `RowList` table of the reference pages.
 */

import type { IReferenceRow } from '~/interfaces/reference-row.interface'

/**
 * The paste-ready Vue attribute for a component prop row:
 *   - boolean type   → `disabled`          (presence = true)
 *   - any other type → `:prop-name=""`     (binding with an empty value)
 *
 * Passed to `<row-list :copy-value>` by the component props table.
 */
export function propCopyAttr (row: IReferenceRow): string {
    const typeLabel = !row.type ? '' : (typeof row.type === 'object' ? row.type.label : row.type)
    const kebab = row.label.replace(/([A-Z])/g, '-$1').toLowerCase()
    const isBoolean = typeLabel === 'boolean' || typeLabel.startsWith('boolean ')

    return isBoolean ? kebab : `:${ kebab }=""`
}

/** Chemin (sans locale) de la page d'une référence de type : `/enums/…` pour un enum, `/types/…` sinon ; `''` pour un primitif ou sans slug. */
export function referenceTypePath (kind: string, slug: string): string {
    if (kind === 'primitive' || !slug) return ''

    return `${ kind === 'enum' ? '/enums' : '/types' }/${ slug }`
}

/** Vrai pour un type de membre appelable (`() => void`, `<T>(x: T) => …`) : la fiche l'affiche `nom()` (§4.4). */
export function isCallableType (type: IReferenceRow['type']): boolean {
    return typeof type === 'string' && type.includes('=>')
}
