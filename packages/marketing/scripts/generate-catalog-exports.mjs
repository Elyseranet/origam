#!/usr/bin/env node
/**
 * generate-catalog-exports.mjs — liste, par catégorie du catalogue, les noms
 * réellement exportés par le sous-chemin du paquet (`origam/utils`,
 * `origam/types`…) et écrit src/consts/catalog-exports.const.ts.
 *
 * Pourquoi : le bouton « Import » d'une fiche (§5.1) ne doit jamais afficher
 * un import qui échoue. Mesuré le 2026-12-02 : la racine `origam` n'exporte
 * AUCUN enum / const / util / composable / directive du catalogue, et 35 utils,
 * 2 types, 4 interfaces ne sont pas joignables depuis leur sous-chemin.
 *
 * Analyse STATIQUE des barils (`export *`, `export { … } from`, déclarations
 * `export …`) depuis packages/ds/src/<dossier>/index.ts — aucune exécution.
 * Non commité (gitignore) : régénéré avant dev / build / typecheck, comme
 * build-stats. Un baril vide fait échouer le script.
 *
 * USAGE  node scripts/generate-catalog-exports.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const defaultRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..')
const OUT_REL = 'packages/marketing/src/consts/catalog-exports.const.ts'

/** Catégorie du catalogue → dossier de packages/ds/src dont le baril sert le sous-chemin `origam/<dossier>`. */
export const CATALOG_EXPORT_DIRS = {
    component: 'components',
    composable: 'composables',
    const: 'consts',
    directive: 'directives',
    enum: 'enums',
    interface: 'interfaces',
    type: 'types',
    util: 'utils'
}

const DECLARATION = /^export\s+(?:declare\s+)?(?:default\s+)?(?:async\s+)?(?:abstract\s+)?(?:const\s+enum|function\*?|const|let|var|class|enum|type|interface)\s+([A-Za-z_$][\w$]*)/gm
const RE_EXPORT_ALL = /^export\s+\*\s+from\s+['"](\.[^'"]+)['"]/gm
const NAMED = /^export\s+(?:type\s+)?\{([^}]*)\}(?:\s+from\s+['"]([^'"]+)['"])?/gm

function resolveModule (fromFile, spec) {
    const base = path.resolve(path.dirname(fromFile), spec)

    return [`${ base }.ts`, path.join(base, 'index.ts'), base].find(candidate => fs.existsSync(candidate) && fs.statSync(candidate).isFile()) ?? null
}

/** Noms exportés par un module TS, `export *` suivis récursivement. */
export function exportedNames (file, seen = new Set()) {
    const names = new Set()
    if (seen.has(file) || !file.endsWith('.ts')) return names
    seen.add(file)

    const src = fs.readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '')

    for (const [, name] of src.matchAll(DECLARATION)) names.add(name)

    for (const [, spec] of src.matchAll(RE_EXPORT_ALL)) {
        const target = resolveModule(file, spec)
        if (target) for (const name of exportedNames(target, seen)) names.add(name)
    }

    for (const [, list] of src.matchAll(NAMED)) {
        for (const part of list.split(',')) {
            const alias = part.trim().replace(/^type\s+/, '').split(/\s+as\s+/).pop()?.trim()
            if (alias && alias !== 'default') names.add(alias)
        }
    }

    return names
}

export function measure (root = defaultRoot) {
    const out = {}

    for (const [kind, dir] of Object.entries(CATALOG_EXPORT_DIRS)) {
        const names = [...exportedNames(path.join(root, 'packages/ds/src', dir, 'index.ts'))].sort()
        if (names.length === 0) throw new Error(`baril vide : packages/ds/src/${ dir }/index.ts`)
        out[kind] = names
    }

    return out
}

export function render (exportsByKind) {
    return `import type { TReferenceKind } from '~/types/api-reference.type'

/**
 * CATALOG_EXPORTS — noms exportés par chaque sous-chemin \`origam/<dossier>\`.
 *
 * GÉNÉRÉ par packages/marketing/scripts/generate-catalog-exports.mjs. NE PAS ÉDITER À LA MAIN.
 * Non commité : régénéré par les scripts dev / build / typecheck du package marketing.
 */
export const CATALOG_EXPORTS: Readonly<Record<TReferenceKind, readonly string[]>> = ${ JSON.stringify(exportsByKind, null, 4) }
`
}

function main () {
    fs.writeFileSync(path.join(defaultRoot, OUT_REL), render(measure()))
    console.log(`écrit ${ OUT_REL }`)
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    try { main() } catch (e) { console.error(`generate-catalog-exports : ${ e.message }`); process.exit(1) }
}
