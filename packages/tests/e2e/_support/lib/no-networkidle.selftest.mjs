#!/usr/bin/env node
/*
 * Auto-test du detecteur `no-networkidle` (#1491). Un detecteur aveugle
 * imprime le meme PASS qu'un depot propre : les fixtures tournent AVANT le balayage.
 * Les fixtures sont construites par concatenation pour que ce fichier ne se flagge pas lui-meme.
 */
import { findNetworkidle } from './no-networkidle.mjs'

const NI = 'network' + 'idle'
const CASES = [
    ['appel waitForLoadState', `await page.waitForLoadState('${NI}')`, 1],
    ['option waitUntil', `await page.goto('/', { waitUntil: "${NI}" })`, 1],
    ['commentaire //', `// await page.waitForLoadState('${NI}')`, 0],
    ['commentaire de fin de ligne', `await x() // jamais waitForLoadState('${NI}')`, 0],
    ['bloc /* */ multiligne', `/**\n * waitForLoadState('${NI}')\n */\nconst a = 1`, 0],
    ['prose seule', `// ${NI} ne resout jamais`, 0],
    ['autre etat de chargement', `await page.waitForLoadState('domcontentloaded')`, 0],
    ['code apres un bloc commente', `/* x */\nawait page.waitForLoadState('${NI}')`, 1],
    ['numero de ligne', `a\nb\nawait page.waitForLoadState('${NI}')`, 1]
]

export function runFixtures () {
    let failures = 0
    for (const [name, src, expected] of CASES) {
        const got = findNetworkidle(src).length
        if (got !== expected) { failures++; console.log(`  ✗ ${name} : attendu ${expected}, obtenu ${got}`) } else console.log(`  ✓ ${name}`)
    }
    if (findNetworkidle(CASES[8][1])[0]?.line !== 3) { failures++; console.log('  ✗ ligne rapportee != 3') }
    return { total: CASES.length, failures }
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
    const { total, failures } = runFixtures()
    console.log(`\n${failures ? '✗' : '✓'} ${total - failures}/${total} fixtures vertes\n`)
    process.exit(failures ? 1 : 0)
}
