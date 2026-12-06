import { themeVarsToVars } from 'origam/utils'
import type { IThemeVars } from 'origam/interfaces'

import type { IThemeBuilderThemeVar, IThemeBuilderThemeVarSection } from '~/interfaces/theme-builder.interface'

type TTree = { [key: string]: string | number | TTree }

const isLeaf = (node: unknown): node is string | number => typeof node === 'string' || typeof node === 'number'

/** Imbrique une valeur sous un chemin : `['color', 'surface', 'default']` → `{ color: { surface: { default } } }`. */
function nest (segments: readonly string[], value: string): TTree {
    return segments.reduceRight<TTree | string>((child, key) => ({ [key]: child }), value) as TTree
}

function leafAt (tree: unknown, segments: readonly string[]): string | undefined {
    const node = segments.reduce<unknown>((cur, key) => (cur && typeof cur === 'object' ? (cur as TTree)[key] : undefined), tree)

    return isLeaf(node) ? String(node) : undefined
}

/**
 * Les variables du THÈME (§6.2) : chaque feuille de `vars` du thème origam,
 * avec la variable CSS que le DS en dérive (`themeVarsToVars`, la même
 * grammaire que les feuilles de jetons publiées) et sa valeur par défaut
 * dans chaque mode. Rien d'inventé : l'arbre vient de `origamLightTheme.vars`.
 */
export function buildThemeVars (light: IThemeVars, dark: IThemeVars): IThemeBuilderThemeVar[] {
    const out: IThemeBuilderThemeVar[] = []

    const walk = (node: TTree, segments: string[]) => {
        for (const [key, child] of Object.entries(node)) {
            const next = [...segments, key]

            if (!isLeaf(child)) {
                walk(child, next)
                continue
            }

            const cssVar = Object.keys(themeVarsToVars(nest(next, String(child)) as IThemeVars))[0]
            if (!cssVar) continue

            out.push({
                path: next.join('.'),
                segments: next,
                cssVar,
                light: String(child),
                dark: leafAt(dark, next) ?? String(child),
                kind: next[0] === 'color' ? 'color' : 'text'
            })
        }
    }

    walk(light as TTree, [])

    return out
}

/** Sections repliables de l'onglet « Thème » : les deux premiers segments (`color.surface`, `rounded`…). */
export function themeVarSections (vars: readonly IThemeBuilderThemeVar[]): IThemeBuilderThemeVarSection[] {
    const sections = new Map<string, IThemeBuilderThemeVar[]>()

    for (const v of vars) {
        const id = v.segments.length > 2 ? v.segments.slice(0, 2).join('.') : v.segments[0] ?? ''
        sections.set(id, [...(sections.get(id) ?? []), v])
    }

    return [...sections].map(([id, list]) => ({ id, vars: list }))
}

/**
 * Sépare les surcharges d'un mode à l'export (§6.1-b) : une variable du thème
 * retourne dans `vars` (arbre sémantique, ce qu'un thème écrit normalement) ;
 * tout le reste — les jetons de composant, sans place dans `vars` — reste dans
 * `cssVars`, l'échappatoire.
 */
export function splitThemeOverrides (overrides: Readonly<Record<string, string>>, vars: readonly IThemeBuilderThemeVar[]): { vars?: IThemeVars, cssVars?: Record<string, string> } {
    const byCssVar = new Map(vars.map(v => [v.cssVar, v]))
    const tree: TTree = {}
    const rest: Record<string, string> = {}

    for (const [cssVar, value] of Object.entries(overrides)) {
        const themeVar = byCssVar.get(cssVar)

        if (!themeVar) {
            rest[cssVar] = value
            continue
        }

        let node = tree
        themeVar.segments.slice(0, -1).forEach((key) => {
            node = (node[key] ??= {}) as TTree
        })
        node[themeVar.segments[themeVar.segments.length - 1]!] = value
    }

    return {
        ...(Object.keys(tree).length ? { vars: tree as IThemeVars } : {}),
        ...(Object.keys(rest).length ? { cssVars: rest } : {})
    }
}

/** `typo.lineHeight` → `typo_line_height` : un segment de clé i18n, toujours en snake_case minuscule. */
export function themeKeyPart (raw: string): string {
    return raw.replaceAll('.', '_').replace(/([a-z0-9])([A-Z])/g, '$1_$2').toLowerCase()
}

/** `bgHover` → `bg hover` : le repli lisible d'un segment que le dictionnaire n'a pas. */
export function humanizeSegment (raw: string): string {
    return raw.replace(/([a-z0-9])([A-Z])/g, '$1 $2').toLowerCase()
}

/** `--origam-btn--primary---background-color` → `btn.primary.background-color` : le chemin lisible d'un jeton de composant. */
export function tokenPath (cssVar: string): string {
    const [block = '', prop = ''] = cssVar.replace(/^--origam-/, '').split('---')

    return [...block.split(/--|__/), prop].filter(Boolean).join('.')
}
