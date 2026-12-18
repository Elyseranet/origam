#!/usr/bin/env node
/*
 * Garde `no-networkidle` (#1491) — aucun `waitForLoadState('networkidle')` / `waitUntil: 'networkidle'`
 * executable dans packages/tests. Sous `nuxt dev` / Histoire le websocket HMR reste ouvert : l'etat
 * n'arrive jamais (timeout 30 s qui ressemble a un defaut produit), et en production il ne dit rien
 * de l'hydratation. Utiliser `waitForHydration` (e2e/_support/hydration.ts, #1843).
 *
 * AUCUNE baseline : le compte est a zero et doit y rester.
 * Fichiers enumeres par l'index git (`listRepoFiles`, #966), jamais par le disque.
 *
 * Run : node packages/tests/e2e/_support/audit-no-networkidle.mjs [--self-test]
 */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { listRepoFiles } from '../../../ds/scripts/guards/lib/git-files.mjs'
import { findNetworkidle } from './lib/no-networkidle.mjs'

const HERE = path.dirname(fileURLToPath(import.meta.url))
const TESTS_ROOT = path.resolve(HERE, '../..')
const REPO_ROOT = path.resolve(TESTS_ROOT, '../..')

if (process.argv.includes('--self-test')) {
    const { runFixtures } = await import('./lib/no-networkidle.selftest.mjs')
    const { total, failures } = runFixtures()
    console.log(`\n${failures ? '✗' : '✓'} ${total - failures}/${total} fixtures vertes\n`)
    process.exit(failures ? 1 : 0)
}

const files = listRepoFiles(TESTS_ROOT, REPO_ROOT)
    .filter((f) => /\.(ts|mts|js|mjs)$/.test(f) && !f.endsWith('.selftest.mjs'))
if (files.length === 0) { console.log('FAIL — 0 fichier mesure : un garde muet est un faux vert.'); process.exit(1) }

const violations = files.flatMap((f) => findNetworkidle(readFileSync(f, 'utf8')).map((v) => ({ file: path.relative(REPO_ROOT, f), ...v })))
console.log('Guard: no-networkidle — waitForHydration, jamais networkidle')
if (violations.length === 0) { console.log(`PASS — 0 usage executable de networkidle dans ${files.length} fichiers.`); process.exit(0) }
for (const v of violations) console.log(`  ${v.file}:${v.line}  ${v.text}`)
console.log(`\nFAIL — ${violations.length} usage(s). Remplacer par \`await waitForHydration(page)\` (e2e/_support/hydration.ts, #1843).`)
process.exit(1)
