/**
 * Guard: every SFC default rule is unscoped (#2017).
 *
 * WHY: see `lib/unscoped-defaults.mjs`. A default left at `.x[data-v-…]`
 * (0,2,0) beats an app override of the same weight whenever the DS CSS is
 * injected after the app's — the Nuxt `lite` regression of #2017.
 *
 * NO BASELINE. The count is at zero and must stay there.
 * Files are enumerated through the git index (`listRepoFiles`, #966), never the disk.
 */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { DS_ROOT } from './lib/components.mjs'
import { listRepoFiles } from './lib/git-files.mjs'
import { findScopedDefaults } from './lib/unscoped-defaults.mjs'

const SRC = path.join(DS_ROOT, 'src', 'components')
const REPO_ROOT = path.resolve(DS_ROOT, '../..')

export function findViolations () {
    const files = listRepoFiles(SRC, REPO_ROOT).filter(f => f.endsWith('.vue'))
    const violations = files.flatMap(file => findScopedDefaults(readFileSync(file, 'utf8')).map(v => ({ file: path.relative(DS_ROOT, file), ...v })))
    return { violations, scanned: files.length }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    const { violations, scanned } = findViolations()
    console.log('─'.repeat(70))
    console.log('Guard: unscoped-defaults — SFC default rules compile to the bare class (0,1,0)')
    console.log('─'.repeat(70))
    if (scanned === 0) {
        console.log('FAIL — measured nothing (0 files): a silent guard is a false green.')
        process.exit(1)
    }
    if (violations.length === 0) {
        console.log(`PASS — 0 scoped default rule(s) in ${scanned} SFC(s).`)
        process.exit(0)
    }
    for (const v of violations) console.log(`  ${v.file}\n      ${v.selector} { ${v.declaration} }`)
    console.log(`\nFAIL — ${violations.length} default rule(s) keep the scoped weight.`)
    console.log('  Move the declarations into `@at-root :global(#{&}) { … }` inside the rule (#2017).')
    process.exit(1)
}
