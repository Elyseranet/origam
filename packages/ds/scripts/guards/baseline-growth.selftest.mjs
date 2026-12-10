/**
 * Self-test for `baseline-growth.mjs`: builds a throwaway git repo, grows a
 * baseline, and checks the guard logic goes red, then waived, then silent on shrink.
 */
import { execFileSync } from 'node:child_process'
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

import { measure } from './lib/baseline-growth.mjs'

const repo = mkdtempSync(path.join(tmpdir(), 'baseline-growth-'))
const git = (...a) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', '-c', 'commit.gpgsign=false', ...a], { cwd: repo, encoding: 'utf8' })
const dir = path.join(repo, 'baseline')
const write = (name, arr) => writeFileSync(path.join(dir, name), JSON.stringify(arr))
const run = () => measure({ repoRoot: repo, baselineDir: dir, baseRef: 'base' })

let failures = 0
const check = (label, ok) => { console.log(`  ${ok ? 'ok  ' : 'FAIL'}  ${label}`); if (!ok) failures++ }

try {
    git('init', '-q', '-b', 'main')
    mkdirSync(dir)
    write('a.json', ['x', 'y'])
    write('b.json', ['z'])
    git('add', '-A'); git('commit', '-q', '-m', 'base'); git('branch', 'base')

    console.log('─'.repeat(70) + '\nSelf-test: baseline-growth\n' + '─'.repeat(70))
    check('untouched baselines : no growth', run().growths.length === 0)

    write('a.json', ['x', 'y', 'fake'])
    git('add', '-A'); git('commit', '-q', '-m', 'feat: add a fake entry')
    const red = run()
    check('a fake entry is flagged (a.json 2 -> 3)', red.growths.length === 1 && red.growths[0].name === 'a.json' && red.growths[0].now === 3)

    write('b.json', ['z', 'one-more'])
    write('c.json', ['brand-new'])
    git('add', '-A'); git('commit', '-q', '-m', 'feat: more\n\nBaseline-Growth: b — decision recorded in the PR')
    const mixed = run()
    check('trailer naming b waives b only', mixed.waived.map(w => w.name).join() === 'b.json')
    check('trailer does not waive a.json nor a NEW file c.json', mixed.growths.map(g => g.name).sort().join() === 'a.json,c.json')

    write('a.json', ['x'])
    git('add', '-A'); git('commit', '-q', '-m', 'fix: shrink')
    check('a shrink is silent', !run().growths.some(g => g.name === 'a.json'))

    let threw = false
    try { measure({ repoRoot: repo, baselineDir: dir, baseRef: 'no-such-ref' }) } catch { threw = true }
    check('unresolvable base ref fails loud', threw)
} finally {
    rmSync(repo, { recursive: true, force: true })
}
if (failures) { console.log(`FAIL — ${failures} case(s).`); process.exit(1) }
console.log('PASS — 6 cases.')
