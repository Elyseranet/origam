/*********************************************************
 * Self-test de `runGuard` (#1016) — plantage vs violation vs succes
 *
 * Run: `node packages/ds/scripts/guards/lib/run-guard.selftest.mjs`
 ********************************************************/
import assert from 'node:assert/strict'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { runGuard } from './run-guard.mjs'

const dir = mkdtempSync(path.join(tmpdir(), 'run-guard-'))

function guard(name, body) {
    const file = path.join(dir, name)

    writeFileSync(file, body)
    return runGuard(file)
}

try {
    assert.equal(guard('ok.mjs', 'process.exit(0)').status, 'pass')
    assert.equal(guard('violation.mjs', 'console.error("1 violation"); process.exit(1)').status, 'violation')

    const brokenImport = guard('broken.mjs', "import './does-not-exist.mjs'")
    assert.equal(brokenImport.status, 'crash')
    assert.match(brokenImport.stderr, /does-not-exist/)

    const throwing = guard('throws.mjs', 'throw new Error("boom")')
    assert.equal(throwing.status, 'crash')
    assert.match(throwing.stderr, /boom/)

    console.log('✓ run-guard : 4/4')
} finally {
    rmSync(dir, { recursive: true, force: true })
}
