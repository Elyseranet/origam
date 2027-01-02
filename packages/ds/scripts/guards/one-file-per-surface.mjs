#!/usr/bin/env node
/**
 * Guard — one interface file per props / emits / slots SURFACE, one hook per
 * composable file, and a component's consts / types / enums in its own file
 * (issue #364).
 *
 * RULE. The maintainer's rule is "un fichier par composant et par composable",
 * refined by the #364 interface lot to "un fichier par SURFACE DISTINCTE":
 * `ITransitionProps` is shared verbatim by 11 wrappers and stays ONE file, but
 * two components that each own a different `defineProps<X>` must not have their
 * `X` declared in the same file — that is what makes the module split (#14,
 * ADR-006) a pure move instead of an untangling job.
 *
 *   1. INTERFACES — a `*.interface.ts` file declares at most ONE distinct
 *      interface per macro kind (`defineProps` / `defineEmits` / `defineSlots`)
 *      among those components actually pass to the macro.
 *   2. COMPOSABLES — a `*.composable.ts` file exports at most ONE `use*` hook
 *      (overload signatures of the same name count once).
 *   3. CONSTS / TYPES / ENUMS — in a component family folder, an export whose
 *      name starts with the words of a component of that family is declared in
 *      a file named after that component (`CHART_RADAR_*` -> `chart-radar.*`).
 *      A symbol that names no component (a bare icon name) is not seen.
 *
 * WHAT IT DOES NOT LOOK AT (printed in the verdict, never behind a flag): a
 * type passed to a macro that is not declared in `src/interfaces/` as
 * `interface` / `type` is not resolved. Inline generics are not seen either.
 *
 * Run: `node packages/ds/scripts/guards/one-file-per-surface.mjs`
 */

import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { report, writeBaseline } from './lib/baseline.mjs'
import { getInternalComponentNames } from './lib/components.mjs'
import { listRepoFiles } from './lib/git-files.mjs'
import { listValueExports } from './lib/composables-exports.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DS_ROOT = path.resolve(__dirname, '../..')
const REPO_ROOT = path.resolve(DS_ROOT, '../..')
const SRC = path.join(DS_ROOT, 'src')
const BASELINE_PATH = path.join(__dirname, 'baseline/one-file-per-surface.json')

const MACRO_RE = /define(Props|Emits|Slots)<\s*([A-Za-z0-9_]+)/g
const DECL_RE = /^export\s+(?:interface|type)\s+([A-Za-z0-9_]+)/gm

/**
 * @param {{ macros: Array<{ kind: string, name: string }>, declaredIn: Map<string, string> }} input
 * @returns {{ ids: string[], details: Map<string, string>, unresolved: string[] }}
 */
export function findMultiSurfaceFiles ({ macros, declaredIn }) {
    const byFileKind = new Map()
    const unresolved = new Set()
    for (const { kind, name } of macros) {
        const file = declaredIn.get(name)
        if (!file) { unresolved.add(name); continue }
        const key = `${file} :: ${kind}`
        if (!byFileKind.has(key)) byFileKind.set(key, new Set())
        byFileKind.get(key).add(name)
    }
    const ids = []
    const details = new Map()
    for (const [id, names] of byFileKind) {
        if (names.size < 2) continue
        ids.push(id)
        details.set(id, `declares ${names.size} distinct ${id.split(' :: ')[1]} surfaces (${[...names].sort().join(', ')}) — one file each.`)
    }
    return { ids: ids.sort(), details, unresolved: [...unresolved].sort() }
}

const words = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1 $2').toLowerCase().split(/[-_ ]+/).filter(Boolean)
// Compared on word boundaries, whatever the casing: `WindowXReverse` is `WindowXreverse`, `Rounded` is not `Round`.
const startsWith = (list, head) => list.some((_, i) => list.slice(0, i + 1).join('') === head.join(''))

/**
 * @param {{ componentsByFamily: Map<string, string[]>, files: Array<{ file: string, family: string, names: string[] }> }} input
 */
export function findMisplacedSymbols ({ componentsByFamily, files, internal = [] }) {
    const ids = []
    const details = new Map()
    for (const { file, family, names } of files) {
        const components = (componentsByFamily.get(family) ?? []).map(words).sort((a, b) => b.length - a.length)
        const own = words(path.basename(file).replace(/\.(const|type|enum)\.ts$/, ''))
        for (const name of names) {
            const symbol = words(name.replace(/^T(?=[A-Z])/, '').replace(/^Origam(?=[A-Z])|^ORIGAM_/, ''))
            const component = components.find(c => startsWith(symbol, c))
            // Internal sub-parts keep their symbols in the parent's file (`file-naming`).
            if (!component || startsWith(own, component) || internal.some(n => words(n).join('') === component.join(''))) continue
            const id = `${file} :: ${name}`
            ids.push(id)
            details.set(id, `\`${name}\` belongs to Origam${component.map(w => w[0].toUpperCase() + w.slice(1)).join('')} — declare it in \`${component.join('-')}.*.ts\`.`)
        }
    }
    return { ids: ids.sort(), details }
}

/** @param {Map<string, string[]>} hooksByFile */
export function findMultiHookFiles (hooksByFile) {
    const ids = []
    const details = new Map()
    for (const [file, names] of hooksByFile) {
        const hooks = [...new Set(names.filter(n => /^use[A-Z]/.test(n)))]
        if (hooks.length < 2) continue
        ids.push(file)
        details.set(file, `exports ${hooks.length} hooks (${hooks.sort().join(', ')}) — one hook per file.`)
    }
    return { ids: ids.sort(), details }
}

function run () {
    const rel = f => path.relative(REPO_ROOT, f).split(path.sep).join('/')

    const macros = []
    for (const f of listRepoFiles(path.join(SRC, 'components'), REPO_ROOT).filter(f => f.endsWith('.vue'))) {
        const text = readFileSync(f, 'utf8')
        for (const m of text.matchAll(MACRO_RE)) macros.push({ kind: m[1], name: m[2] })
    }

    const declaredIn = new Map()
    for (const f of listRepoFiles(path.join(SRC, 'interfaces'), REPO_ROOT).filter(f => f.endsWith('.interface.ts'))) {
        for (const m of readFileSync(f, 'utf8').matchAll(DECL_RE)) declaredIn.set(m[1], rel(f))
    }

    const hooksByFile = new Map()
    for (const f of listRepoFiles(path.join(SRC, 'composables'), REPO_ROOT).filter(f => f.endsWith('.composable.ts'))) {
        hooksByFile.set(rel(f), listValueExports(f))
    }

    const componentsByFamily = new Map()
    for (const f of listRepoFiles(path.join(SRC, 'components'), REPO_ROOT)) {
        const name = path.basename(f).match(/^Origam(\w+)\.vue$/)?.[1]
        if (!name) continue
        const family = path.basename(path.dirname(f))
        componentsByFamily.set(family, [...(componentsByFamily.get(family) ?? []), name])
    }
    const layerFiles = ['consts', 'types', 'enums'].flatMap(layer => listRepoFiles(path.join(SRC, layer), REPO_ROOT))
        .filter(f => /\.(const|type|enum)\.ts$/.test(f))
        .map(f => ({
            file: rel(f),
            family: path.basename(path.dirname(f)),
            names: [...readFileSync(f, 'utf8').matchAll(/^export\s+(?:declare\s+)?(?:const\s+enum|const|type|enum)\s+(\w+)/gm)].map(m => m[1])
        }))

    const surfaces = findMultiSurfaceFiles({ macros, declaredIn })
    const misplaced = findMisplacedSymbols({ componentsByFamily, files: layerFiles, internal: getInternalComponentNames().map(n => n.replace(/^Origam/, '')) })
    const hooks = findMultiHookFiles(hooksByFile)
    const ids = [...surfaces.ids, ...hooks.ids, ...misplaced.ids]
    const detailsById = new Map([...surfaces.details, ...hooks.details, ...misplaced.details])

    if (process.argv.includes('--update-baseline')) {
        const written = writeBaseline(BASELINE_PATH, ids)
        console.log(`Baseline written: ${written.length} entr${written.length === 1 ? 'y' : 'ies'} -> ${BASELINE_PATH}`)
        process.exit(0)
    }

    process.exit(report({
        guardName: 'one-file-per-surface (one interface file per props/emits/slots surface, one hook per composable file, consts/types/enums in their component file)',
        baselinePath: BASELINE_PATH,
        currentIds: ids,
        detailsById,
        fixHint: 'Split the file: one `*.interface.ts` per distinct surface a component passes to defineProps/defineEmits/defineSlots (shared surfaces like ITransitionProps stay one file), one `use*` hook per `*.composable.ts`. Re-export the new file from `interfaces/index.ts`; symbol names do not change. A misplaced const/type/enum moves to `<layer>/<Family>/<component>.<kind>.ts`.',
        coverageNote: `Scanned ${macros.length} define* macros, ${hooksByFile.size} composable files, ${layerFiles.length} consts/types/enums files; ${surfaces.unresolved.length} macro type(s) not declared in src/interfaces/ were not resolved.`
    }))
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
    run()
}
