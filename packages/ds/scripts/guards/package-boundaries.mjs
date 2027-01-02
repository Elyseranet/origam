/**
 * Guard: the source tree can be cut into the 3.0.0 packages (#1709).
 *
 * RULE, against the table in `scripts/packages.mjs`:
 *   1. TABLE — every component family is listed exactly once, no listed family is
 *      missing from `src/components/`, and a package only depends on packages
 *      declared above it (so the graph cannot loop).
 *   2. IMPORTS — a file only imports files of its own package, or of a package its
 *      own one depends on. `import type` counts: it ends up in the published `.d.ts`.
 *
 * `core` holds everything that is not a family, `Commons/` included. So a file
 * that shared code needs cannot stay in the folder of a non-core family: it goes to
 * `Commons/`. An instance type (`TOrigamX`) imports its component, so it stays.
 *
 * NOT CHECKED: layer barrels (`consts/index.ts`), as importer or as target — the
 * build splits them by package. Imports of a barrel are `no-barrel-imports`' job.
 * `*.type-test.ts` files are not checked either: they are never published.
 *
 * NO BASELINE. Files come from the git index (`listRepoFiles`, #966).
 *
 * Run: `node packages/ds/scripts/guards/package-boundaries.mjs`
 */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { PACKAGES, packageOf } from '../packages.mjs'
import { SPECIFIER, stripComments } from './lib/barrel-imports.mjs'
import { DS_ROOT } from './lib/components.mjs'
import { listRepoFiles } from './lib/git-files.mjs'

const SRC = path.join(DS_ROOT, 'src')
const LAYER_BARREL = /^[^/]+\/index\.ts$/

/** @returns {string[]} what is wrong in the table itself */
export function findTableErrors (families, packages = PACKAGES) {
    const names = Object.keys(packages)
    const listed = names.flatMap(name => packages[name].families)
    return [
        ...families.filter(f => !listed.includes(f)).map(f => `family \`${f}\` is in no package`),
        ...listed.filter((f, i) => listed.indexOf(f) !== i).map(f => `family \`${f}\` is listed twice`),
        ...listed.filter(f => !families.includes(f)).map(f => `family \`${f}\` does not exist in src/components/`),
        ...names.flatMap((name, i) => packages[name].dependsOn
            .filter(dep => !names.slice(0, i).includes(dep))
            .map(dep => `package \`${name}\` depends on \`${dep}\`, which is not declared above it`))
    ]
}

/**
 * @param {Map<string, string>} sources path relative to `src/` -> content
 * @returns {{ violations: Array<{ file: string, target: string, from: string, to: string }>, crossing: number }}
 */
export function findForbiddenImports (sources, packages = PACKAGES) {
    const violations = []
    let crossing = 0
    for (const [file, source] of sources) {
        if (LAYER_BARREL.test(file)) continue
        const from = packageOf(file, packages)
        for (const [, , spec] of stripComments(source).matchAll(SPECIFIER)) {
            if (!spec.startsWith('.') && !spec.startsWith('@/')) continue
            const base = spec.startsWith('@/') ? spec.slice(2) : path.posix.join(path.posix.dirname(file), spec)
            const target = [base, `${base}.ts`, `${base}.d.ts`, `${base}/index.ts`].find(p => sources.has(p))
            if (!target || LAYER_BARREL.test(target)) continue
            const to = packageOf(target, packages)
            if (to === from) continue
            crossing++
            if (!packages[from].dependsOn.includes(to)) violations.push({ file, target, from, to })
        }
    }
    return { violations, crossing }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    const files = listRepoFiles(SRC, path.resolve(DS_ROOT, '../..')).filter(f => /\.(ts|vue)$/.test(f) && !f.endsWith('.type-test.ts'))
    const sources = new Map(files.map(f => [path.relative(SRC, f), readFileSync(f, 'utf8')]))
    const families = [...new Set([...sources.keys()].filter(f => /^components\/[^/]+\//.test(f)).map(f => f.split('/')[1]))]
    const tableErrors = findTableErrors(families)
    const { violations, crossing } = findForbiddenImports(sources)

    console.log('─'.repeat(70))
    console.log('Guard: package-boundaries — src/ can be cut into the packages of scripts/packages.mjs')
    console.log('─'.repeat(70))
    if (crossing === 0) {
        console.log(`FAIL — measured nothing (${files.length} files, 0 import between packages): a silent guard is a false green.`)
        process.exit(1)
    }
    if (tableErrors.length === 0 && violations.length === 0) {
        console.log(`PASS — ${families.length} families in ${Object.keys(PACKAGES).length} packages, ${crossing} imports between packages, all allowed.`)
        process.exit(0)
    }
    for (const e of tableErrors) console.log(`  table: ${e}`)
    for (const v of violations) console.log(`  ${v.file} (${v.from})\n      imports ${v.target} (${v.to})`)
    console.log(`\nFAIL — ${tableErrors.length} table error(s), ${violations.length} forbidden import(s).`)
    console.log('  Shared by several packages? Move the file to `Commons/`. Otherwise move the code to the package that uses it.')
    process.exit(1)
}
