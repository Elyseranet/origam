/*********************************************************
 * Self-test de `single-manager-tree.mjs`.
 *
 * @description
 * Fabrique de vrais arbres `node_modules/` dans un repertoire temporaire et
 * verifie le verdict de `scanRepo`. RAPPEL : melange de gestionnaires, vrai
 * dossier dans un arbre pnpm (#382), doublon nom@version dans un arbre npm.
 * PRECISION : un arbre npm pur, un arbre pnpm pur (liens vers `.pnpm/` et
 * vers le workspace) et un arbre npm avec deux VERSIONS d'un meme paquet ne
 * doivent pas rougir — un faux positif sur un depot sain desactive le garde.
 *
 * Run: node packages/ds/scripts/guards/single-manager-tree.selftest.mjs
 ********************************************************/
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

import { scanRepo } from './single-manager-tree.mjs'

const pkg = (root, rel, version) => {
    const dir = path.join(root, rel)

    mkdirSync(dir, { recursive: true })
    writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ name: path.basename(rel), version }))
}
const touch = (root, rel) => {
    mkdirSync(path.dirname(path.join(root, rel)), { recursive: true })
    writeFileSync(path.join(root, rel), '')
}
const base = () => {
    const root = mkdtempSync(path.join(tmpdir(), 'smt-'))

    mkdirSync(path.join(root, 'packages/ds'), { recursive: true })
    mkdirSync(path.join(root, 'packages/tests'), { recursive: true })

    return root
}

const npmTree = (root) => {
    touch(root, 'node_modules/.package-lock.json')
    pkg(root, 'node_modules/playwright', '1.59.1')
    symlinkSync(path.join(root, 'packages/ds'), path.join(root, 'node_modules/origam'))
}
const pnpmTree = (root) => {
    touch(root, 'node_modules/.modules.yaml')
    pkg(root, 'node_modules/.pnpm/playwright@1.59.1/node_modules/playwright', '1.59.1')
    symlinkSync(path.join(root, 'node_modules/.pnpm/playwright@1.59.1/node_modules/playwright'), path.join(root, 'node_modules/playwright'))
    symlinkSync(path.join(root, 'packages/ds'), path.join(root, 'node_modules/origam'))
}

const CASES = [
    ['PRECISION arbre npm pur', (r) => npmTree(r), false],
    ['PRECISION arbre pnpm pur (liens .pnpm + workspace)', (r) => pnpmTree(r), false],
    ['PRECISION arbre yarn pur', (r) => { touch(r, 'node_modules/.yarn-state.yml'); pkg(r, 'node_modules/vue', '3.5.45') }, false],
    ['PRECISION npm : deux versions differentes (racine 1.0.0, workspace 2.0.0)', (r) => {
        npmTree(r); pkg(r, 'node_modules/foo', '1.0.0'); pkg(r, 'packages/tests/node_modules/foo', '2.0.0')
    }, false],
    ['PRECISION aucun node_modules', () => {}, false],
    ['RAPPEL melange npm + pnpm dans la meme racine', (r) => {
        npmTree(r); touch(r, 'node_modules/.modules.yaml')
    }, true],
    ['RAPPEL racine npm, workspace pnpm', (r) => {
        npmTree(r); touch(r, 'packages/tests/node_modules/.modules.yaml')
    }, true],
    ['RAPPEL #382 : vrai dossier playwright dans un arbre pnpm', (r) => {
        pnpmTree(r); rmSync(path.join(r, 'node_modules/playwright')); pkg(r, 'node_modules/playwright', '1.59.1')
    }, true],
    ['RAPPEL doublon nom@version npm (racine + workspace)', (r) => {
        npmTree(r); pkg(r, 'packages/tests/node_modules/playwright', '1.59.1')
    }, true]
]

let failures = 0

for (const [label, build, shouldFlag] of CASES) {
    const root = base()

    try {
        build(root)

        const flagged = scanRepo(root).violations.size > 0

        if (flagged !== shouldFlag) {
            console.error(`✘ ${label} — attendu ${shouldFlag ? 'ROUGE' : 'VERT'}, obtenu ${flagged ? 'ROUGE' : 'VERT'}`)
            failures++
        }
    } finally {
        rmSync(root, { recursive: true, force: true })
    }
}

if (failures) {
    console.error(`\nsingle-manager-tree self-test : ${failures}/${CASES.length} cas en echec.`)
    process.exit(1)
}

console.log(`✔ single-manager-tree self-test : ${CASES.length}/${CASES.length} cas.`)
