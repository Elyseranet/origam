/**
 * Guard: a baseline file may only shrink (#1023).
 * Compares every `baseline/*.json` entry count with the merge-base against
 * `BASELINE_GROWTH_BASE` (default `origin/develop`). Growth fails unless a commit
 * in the range carries `Baseline-Growth: <file> — <reason>`. See lib/baseline-growth.mjs.
 */
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { DS_ROOT } from './lib/components.mjs'
import { measure } from './lib/baseline-growth.mjs'

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
    const baseRef = process.env.BASELINE_GROWTH_BASE || 'origin/develop'
    const { entries, mergeBase, growths, waived } = measure({
        repoRoot: path.resolve(DS_ROOT, '../..'),
        baselineDir: path.join(DS_ROOT, 'scripts/guards/baseline'),
        baseRef
    })
    console.log('─'.repeat(70))
    console.log(`Guard: baseline-growth — baselines only shrink (vs merge-base ${mergeBase.slice(0, 9)} with ${baseRef})`)
    console.log('─'.repeat(70))
    if (entries.length === 0) {
        console.log('FAIL — measured no baseline file: a silent guard is a false green.')
        process.exit(1)
    }
    for (const w of waived) console.log(`  ⚠ WAIVED  ${w.name}: ${w.base} -> ${w.now}  (${w.reason})`)
    if (growths.length === 0) {
        console.log(`PASS — ${entries.length} baseline file(s), none grew${waived.length ? ` (${waived.length} waived, see above)` : ''}.`)
        process.exit(0)
    }
    for (const g of growths) console.log(`  ✗ ${g.name}: ${g.base} -> ${g.now}  (+${g.now - g.base})`)
    console.log(`\nFAIL — ${growths.length} baseline file(s) grew.`)
    console.log('  Fix the violation instead of baselining it. If growth is a deliberate decision, add to a')
    console.log('  commit message of this branch:  Baseline-Growth: <file-without-.json> — <reason>')
    process.exit(1)
}
