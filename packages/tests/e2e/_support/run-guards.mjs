#!/usr/bin/env node
/**
 * Runner for the e2e guards — runs them ALL, aggregates their exit codes, and
 * never short-circuits.
 *
 * Today the list holds one guard (`spec-coverage`: every spec is run by a CI
 * job or recorded as not being so). The runner stays because of what it
 * guarantees: `a && b` would run `b` only if `a` succeeded, and `a; b` would
 * keep only the LAST exit code, so a failing first guard followed by a passing
 * second would exit 0 — a red run reported green (#534). Each guard is spawned,
 * let finish, and every status is OR-ed together.
 *
 * Usage:
 *     node e2e/_support/run-guards.mjs              # the audits
 *     node e2e/_support/run-guards.mjs --self-test  # each guard's own self-test
 */

import { spawnSync } from 'node:child_process'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const argv = process.argv.slice(2)
const SELF_TEST = argv.includes('--self-test')

// Test-only override (see TU/e2e-support/run-guards.spec.ts, #534): the
// aggregation logic below (spawn each guard, OR their exit codes, never
// short-circuit) is exactly the thing #534 was filed against — "a failing
// guard blocks Playwright but the caller still sees exit 0". Proving that
// stays fixed means running THIS file, unmodified, against a guard we
// control instead of the real detectors. RUN_GUARDS_FIXTURE_FILES, when set, replaces
// GUARDS with a synthetic list built from a comma-separated list of
// absolute script paths. Unset in every real invocation (CLI, pretest:e2e,
// CI) — the production GUARDS list below is untouched.
const FIXTURE_FILES = process.env.RUN_GUARDS_FIXTURE_FILES

const GUARDS = FIXTURE_FILES
    ? FIXTURE_FILES.split(',').map((file, i) => ({ name: `fixture-${i}`, file, covers: '(fixture — test-only, RUN_GUARDS_FIXTURE_FILES)' }))
    : [
        // #824 — judges WHETHER a CI job runs a spec (a green spec nobody launches protects nothing: #810).
        { name: 'spec-coverage', file: join(HERE, 'audit-spec-coverage.mjs'), covers: 'specs executees par un job de CI, ou enregistrees comme ne l\'etant pas' },
        // #1491 — networkidle ne resout jamais sous dev server (WS HMR) et ne prouve pas l'hydratation.
        { name: 'no-networkidle', file: join(HERE, 'audit-no-networkidle.mjs'), covers: 'aucun networkidle executable dans packages/tests (utiliser waitForHydration)' }
    ]

const GUARD_TIMEOUT_MS = Number(process.env.RUN_GUARDS_TIMEOUT_MS) || 300_000

const mode = SELF_TEST ? '--self-test' : null
const label = SELF_TEST ? 'self-tests' : 'audits'

console.log(`\n═══ Variant guards — ${label} (${GUARDS.length} gardes, exécutés tous, codes agrégés) ═══\n`)

const results = []
for (const g of GUARDS) {
    console.log(`\n─── ${g.name} — ${g.covers} ───\n`)
    // stdio 'inherit': the diagnostic is the product. Never capture-and-summarise
    // it away — a guard whose findings get swallowed by its own runner is the
    // failure mode this whole exercise is about.
    const r = spawnSync(process.execPath, mode ? [g.file, mode] : [g.file], {
        stdio: 'inherit',
        // #1991 — un garde qui ne rend pas la main bloquait la CI 30+ min sans message.
        timeout: GUARD_TIMEOUT_MS,
        killSignal: 'SIGKILL'
    })
    if (r.error?.code === 'ETIMEDOUT') console.log(`\n⛔ ${g.name} n'a pas rendu la main en ${GUARD_TIMEOUT_MS / 1000} s — tué (#1991).`)
    // A guard killed by a signal (OOM, timeout) has status === null. Treating
    // that as 0 would let a crashed guard read as a pass.
    const code = r.status === null ? 1 : r.status
    results.push({ ...g, code, signal: r.signal })
}

console.log(`\n═══ Récapitulatif ═══\n`)
for (const r of results) {
    const state = r.code === 0 ? '✓ vert' : `✗ ROUGE (exit ${r.code}${r.signal ? `, signal ${r.signal}` : ''})`
    console.log(`  ${state.padEnd(28)} ${r.name}  — ${r.covers}`)
}

const failed = results.filter((r) => r.code !== 0)
if (!failed.length) {
    // ⛔ Le compte est derive de `results`, jamais ecrit en dur : la phrase
    // disait « les DEUX moities » et il y a trois gardes depuis #824. Un
    // recapitulatif qui annonce un perimetre faux est la meme famille de
    // defaut que les gardes qu'il agrege.
    console.log(`\n✓ ${results.length}/${results.length} gardes verts — les ${results.length} partitions de la suite ont été examinées.\n`)
    process.exit(0)
}

console.log(
    `\n✗ ${failed.length}/${results.length} garde(s) en échec : ${failed.map((f) => f.name).join(', ')}.`
    + `\n  Les ${results.length - failed.length} autre(s) ont TOUT DE MÊME tourné — leur verdict ci-dessus est valide.\n`
)
process.exit(1)
