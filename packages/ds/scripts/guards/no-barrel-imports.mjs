/**
 * Guard: no file in `packages/ds/src` imports from an internal barrel (#366).
 *
 * WHY: see `lib/barrel-imports.mjs`. Measured under #366: with barrel edges the
 * runtime import graph holds a 138-file cycle, without them it is acyclic.
 * 1 618 sites were converted; this guard stops them coming back.
 *
 * NO BASELINE. The count is at zero and must stay there.
 * Files are enumerated through the git index (`listRepoFiles`, #966), never the disk.
 */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { DS_ROOT } from './lib/components.mjs'
import { listRepoFiles } from './lib/git-files.mjs'
import { findBarrelSpecifiers } from './lib/barrel-imports.mjs'

const SRC = path.join(DS_ROOT, 'src')
const REPO_ROOT = path.resolve(DS_ROOT, '../..')

export function findViolations () {
    const files = listRepoFiles(SRC, REPO_ROOT).filter(f => /\.(ts|vue)$/.test(f) && !f.endsWith('.d.ts'))
    const barrelDirs = new Set(files.filter(f => path.basename(f) === 'index.ts').map(f => path.dirname(f)).filter(d => path.dirname(d) === SRC))
    const violations = []
    for (const file of files) {
        for (const spec of findBarrelSpecifiers(readFileSync(file, 'utf8'), file, SRC, barrelDirs)) {
            violations.push({ file: path.relative(DS_ROOT, file), spec })
        }
    }
    return { violations, scanned: files.length, barrels: barrelDirs.size }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    const { violations, scanned, barrels } = findViolations()
    console.log('─'.repeat(70))
    console.log('Guard: no-barrel-imports — internal code imports the defining file, never a barrel')
    console.log('─'.repeat(70))
    if (scanned === 0 || barrels === 0) {
        console.log(`FAIL — measured nothing (${scanned} files, ${barrels} barrels): a silent guard is a false green.`)
        process.exit(1)
    }
    if (violations.length === 0) {
        console.log(`PASS — 0 barrel import(s) in ${scanned} files (${barrels} barrels known).`)
        process.exit(0)
    }
    for (const v of violations) console.log(`  ${v.file}\n      from '${v.spec}'`)
    console.log(`\nFAIL — ${violations.length} import(s) go through a barrel.`)
    console.log('  Import the file that defines the symbol (e.g. \'../../enums/Commons/mdi.enum\').')
    process.exit(1)
}
