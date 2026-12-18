/**
 * reference-row.util.ts — helpers over `IReferenceRow`, the row shape shared
 * by every `RowList` table of the reference pages.
 */

import { CUSTOMIZE_PREVIEW_PATTERNS, CUSTOMIZE_TOKEN_REF, EXPOSED_REACTIVE_TYPE } from '~/consts/reference-row.const'
import { CUSTOMIZE_PREVIEW, EXPOSED_KIND } from '~/enums/reference-row.enum'
import type { ICustomizeRow, IExposedView, IInterfacePropGroup, IReferenceRow } from '~/interfaces/reference-row.interface'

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

/** Position de la parenthèse fermante qui répond à celle de `start`, en ignorant les `=>` ; `-1` si elle manque. */
function closingIndex (text: string, start: number, open: string, close: string): number {
    let depth = 0

    for (let i = start; i < text.length; i++) {
        if (text[i] === open) depth++
        else if (text[i] === close && text[i - 1] !== '=') depth--

        if (depth === 0) return i
    }

    return -1
}

/** Noms des paramètres d'une liste `a: A, b?: B`, séparés aux virgules de premier niveau. */
function parameterNames (list: string): string {
    const names: string[] = []
    let depth = 0
    let current = ''

    for (const char of `${ list },`) {
        if ('([{<'.includes(char)) depth++
        else if (')]}>'.includes(char) && !current.endsWith('=')) depth--

        if (char === ',' && depth === 0) {
            names.push(current.split(':')[0].trim())
            current = ''
        } else current += char
    }

    return names.filter(Boolean).join(', ')
}

/**
 * Nature, paramètres et retour d'un membre exposé (§4.4), lus dans son type :
 * `<T>(props: T, exclude?: string[]) => Partial<T>` → méthode `props, exclude?`
 * renvoyant `Partial<T>` ; `Ref<boolean>` → réactif ; le reste → valeur.
 */
export function exposedView (type: IReferenceRow['type']): IExposedView {
    const text = typeof type === 'string' ? type.trim() : ''

    if (!isCallableType(text)) {
        return { kind: EXPOSED_REACTIVE_TYPE.test(text) ? EXPOSED_KIND.REACTIVE : EXPOSED_KIND.VALUE, params: '', returns: text }
    }

    // Les génériques `<T extends object>` précèdent la liste de paramètres.
    const afterGenerics = text.startsWith('<') ? closingIndex(text, 0, '<', '>') + 1 : 0
    const open = text.indexOf('(', afterGenerics)
    const close = open < 0 ? -1 : closingIndex(text, open, '(', ')')

    if (close < 0) return { kind: EXPOSED_KIND.METHOD, params: '', returns: text }

    return {
        kind: EXPOSED_KIND.METHOD,
        params: parameterNames(text.slice(open + 1, close)),
        returns: text.slice(close + 1).replace(/^\s*=>\s*/, '').trim()
    }
}

/** Ce que l'aperçu d'une variable peint, lu dans le dernier segment de son nom. */
function previewOf (cssVar: string): CUSTOMIZE_PREVIEW {
    const property = cssVar.split('---').pop() ?? ''

    return CUSTOMIZE_PREVIEW_PATTERNS.find(({ pattern }) => pattern.test(property))?.kind ?? CUSTOMIZE_PREVIEW.NONE
}

/**
 * Fusionne les variables CSS et l'extrait de jetons d'un composant en une seule liste (§4.5 + §4.6).
 * Les deux disaient la même chose sous deux syntaxes : on garde les variables, dont la description
 * est reprise du jeton quand elle manque, puis les jetons qu'aucune variable ne porte.
 */
export function customizeRows (cssVars: IReferenceRow[], tokens: IReferenceRow[]): ICustomizeRow[] {
    const tokenByName = new Map(tokens.map(token => [token.label, token]))
    const named = new Set(cssVars.map(row => row.label))
    const fromVars = cssVars.map((row) => {
        const token = tokenByName.get(row.label)
        const ref = CUSTOMIZE_TOKEN_REF.exec(row.value ?? '')
        const describe = row.descriptionFallback ? row : token

        return {
            title: ref ? ref[1] : dottedName(row.label),
            cssVar: row.label,
            literal: ref ? '' : (row.value ?? ''),
            preview: previewOf(row.label),
            descriptionKey: describe?.descriptionKey ?? '',
            descriptionFallback: describe?.descriptionFallback ?? ''
        }
    })
    const fromTokens = tokens.filter(token => !named.has(token.label)).map(token => ({
        title: dottedName(token.label),
        cssVar: token.label,
        literal: '',
        preview: previewOf(token.label),
        descriptionKey: token.descriptionKey ?? '',
        descriptionFallback: token.descriptionFallback
    }))

    return [...fromVars, ...fromTokens]
}

/** `--origam-btn---border-radius` → `btn.border-radius` : le nom de la variable sans le préfixe du design system. */
function dottedName (cssVar: string): string {
    return cssVar.replace(/^--origam-/, '').replace(/---/g, '.').replace(/__/g, '.')
}

/**
 * Les props rangées par interface déclarante, dans l'ordre où l'extraction les a posées : celles de l'interface du composant
 * d'abord (le compilateur liste les membres propres avant les hérités), puis chaque interface héritée. Les props sans origine
 * connue closent la liste.
 */
export function groupPropRowsByInterface (rows: IReferenceRow[]): IInterfacePropGroup[] {
    const byInterface = new Map<string, IReferenceRow[]>()

    for (const row of rows) {
        const name = row.declaredIn ?? ''

        byInterface.set(name, [...(byInterface.get(name) ?? []), row])
    }

    const groups = [...byInterface].map(([interfaceName, groupRows]) => ({ interfaceName, rows: groupRows }))

    return [...groups.filter(g => g.interfaceName), ...groups.filter(g => !g.interfaceName)]
}
