#!/usr/bin/env node
/**
 * Runs every architecture guard and reports a combined summary. Each guard
 * is a standalone script (`node scripts/guards/{guard}.mjs`) — this file
 * only sequences them so CI and local runs get one exit code and one
 * legible summary instead of four separate invocations.
 *
 * See packages/ds/scripts/guards/README.md for what each guard checks, how
 * to read a failure, and how to retire a baseline entry once fixed.
 */

import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { runGuard } from './lib/run-guard.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const GUARDS = [
    'no-declarations-in-vue.mjs',
    'no-variant-css.mjs',
    'instance-types.mjs',
    'file-naming.mjs',
    'unconsumed-props.mjs',
    'raw-props-usage.mjs',
    'no-usedefaults-in-components.mjs',
    'emits-completeness.mjs',
    'layer-folders.mjs',
    'seed-source-paths.mjs',
    'comment-format.mjs',
    'pnpm-tree-integrity.mjs',
    'overrides-parity.mjs',
    'token-var-channels.mjs',
    'token-var-channels-marketing.mjs',
    'token-twins.mjs',
    'dead-handlers.mjs',
    'function-as-value.mjs',
    'id-forwarding.mjs',
    't-fallback.mjs',
    'composable-setup-reads.mjs',
    'unemitted-declarations.mjs',
    'prop-shadowing.mjs',
    'class-fallthrough.mjs',
    'pnpm-script-exists.mjs',
    'vrt-lockstep.mjs',
    'unitless-zero-in-calc.mjs',
    'ts-token-refs.mjs',
    'theme-channel-confiscation.mjs',
    'inherit-attrs-fragment-root.mjs',
    'marketing-server-leak.mjs',
    'main-css-fresh.mjs',
    'one-file-per-surface.mjs',
    'no-barrel-imports.mjs',
    'baseline-growth.mjs'
]

/*********************************************************
 * Racine auditee — affichee, et comparee au repertoire courant
 *
 * @description
 * Chaque garde derive sa racine de `__dirname`, c'est-a-dire de l'endroit
 * ou LE SCRIPT est installe — jamais du repertoire courant. Invoquer
 * `node /chemin/absolu/vers/le/depot/principal/.../run-all.mjs` depuis un
 * autre arbre (un worktree, par exemple) audite donc le depot principal et
 * annonce « 11/11 » avec aplomb, alors que le code reellement present dans
 * l'arbre appelant n'a jamais ete regarde.
 *
 * @description
 * C'est le pire genre de faux negatif : il ressemble a un resultat propre
 * et complet. Constate pendant le pilote d'inspection #364 — un agent dont
 * le worktree etait anterieur a l'introduction des gardes a obtenu 11/11 en
 * appelant la copie du depot principal, sur un fichier qui violait
 * activement un garde a baseline zero.
 *
 * @description
 * Le correctif n'est pas de basculer sur `cwd` — `__dirname` est le bon
 * choix, il rend le script appelable de partout. Le correctif est de DIRE
 * quelle racine a ete auditee, et d'avertir bruyamment quand l'appelant
 * n'est pas dedans.
 ********************************************************/
const AUDITED_ROOT = path.resolve(__dirname, '../../../..')
const cwd = process.cwd()

console.log(`Racine auditee : ${AUDITED_ROOT}`)

if (!cwd.startsWith(AUDITED_ROOT)) {
    console.log('')
    console.log('⛔ ATTENTION — le repertoire courant n\'est PAS dans la racine auditee.')
    console.log(`   courant : ${cwd}`)
    console.log('   Les gardes vont analyser la racine ci-dessus, PAS votre arbre.')
    console.log('   Lancez-les depuis une copie qui contient elle-meme scripts/guards/.')
    console.log('')
}

/*
 * GUARDS_SKIP=a.mjs,b.mjs — leaves those guards out of the run. Only the non-blocking
 * npm CI job uses it (#1954 lot 2): `pnpm-tree-integrity` is pnpm-only until lot 3 rewrites it.
 */
const skipped = new Set((process.env.GUARDS_SKIP ?? '').split(',').filter(Boolean))
const guardsToRun = GUARDS.filter((g) => !skipped.has(g))
if (skipped.size) console.log(`Gardes ignores (GUARDS_SKIP) : ${[...skipped].join(', ')}`)

const violations = []
const crashes = []
const started = Date.now()

for (const guard of guardsToRun) {
    const { status, code, signal } = runGuard(path.join(__dirname, guard))

    if (status === 'violation') violations.push(guard)
    else if (status === 'crash') {
        crashes.push(guard)
        console.error(`\n⛔ PLANTAGE — ${guard} n'a pas pu s'executer (exit ${code}${signal ? `, signal ${signal}` : ''}). Ce n'est pas une violation : corrigez la garde elle-meme.`)
    }
}

const failed = violations.length + crashes.length
const elapsedMs = Date.now() - started
console.log(`\n${guardsToRun.length - failed}/${guardsToRun.length} guards passed in ${(elapsedMs / 1000).toFixed(1)}s.`)
if (violations.length) console.log(`Violations : ${violations.join(', ')}`)
if (crashes.length) console.log(`Plantages (chargement/execution) : ${crashes.join(', ')}`)

process.exit(failed > 0 ? 1 : 0)
