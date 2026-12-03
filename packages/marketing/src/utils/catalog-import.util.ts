import type { TReferenceKind } from '../types/api-reference.type'

/** Dossier de packages/ds/src servi par `origam/<dossier>` (même table que scripts/generate-catalog-exports.mjs). */
const IMPORT_DIRS: Readonly<Record<TReferenceKind, string>> = {
    component: 'components',
    composable: 'composables',
    const: 'consts',
    directive: 'directives',
    enum: 'enums',
    interface: 'interfaces',
    type: 'types',
    util: 'utils'
}

/** Nom du symbole exporté pour une entrée : `OrigamAlert`, `vClickOutside`, ou le nom tel quel. */
export function catalogExportName (kind: TReferenceKind, name: string): string {
    if (kind === 'component') return `Origam${ name }`
    if (kind === 'directive') return `v${ name.replace(/^v-/, '').replace(/(^|-)(\w)/g, (_, __, letter: string) => letter.toUpperCase()) }`

    return name
}

/**
 * Ligne d'import d'une entrée (§5.1), sur le sous-chemin canonique et en
 * `import type` pour un type ou une interface — ou `null` si le baril de ce
 * sous-chemin n'exporte pas le symbole : on n'affiche jamais un import qui échoue.
 */
export function catalogImportStatement (kind: TReferenceKind, name: string, exported: readonly string[]): string | null {
    const symbol = catalogExportName(kind, name)

    if (!exported.includes(symbol)) return null

    const typeOnly = kind === 'type' || kind === 'interface'

    return `import ${ typeOnly ? 'type ' : '' }{ ${ symbol } } from 'origam/${ IMPORT_DIRS[kind] }'`
}
