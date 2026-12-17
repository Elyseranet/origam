#!/usr/bin/env node
/*********************************************************
 * Garde — un seul gestionnaire de paquets par arbre
 *
 * @description
 * Le depot s'installe avec npm, pnpm ou yarn (#1954), mais UN SEUL a la fois
 * dans un meme arbre. Ce garde rougit quand les `node_modules/` du depot
 * portent la trace de deux gestionnaires melanges, ou une copie physique en
 * double d'un meme paquet.
 *
 * @description
 * ⛔ POURQUOI — issue #382, la panne la plus trompeuse rencontree. Un
 * `npm install` lance dans un arbre pnpm y avait laisse 676 vrais dossiers,
 * dont `node_modules/playwright` : DEUX copies physiques de playwright 1.59.1,
 * meme version, deux realpaths, donc deux registres `test.describe` pour
 * Node. Le message accusait « two different versions of @playwright/test »
 * alors qu'aucun conflit de version n'existait. Ce que Node distingue n'est
 * pas le numero de version mais le REALPATH.
 *
 * @description
 * Le garde ne depend d'aucun gestionnaire, il reconnait leurs marqueurs :
 *   - pnpm : `node_modules/.pnpm/` ou `.modules.yaml`
 *   - npm  : `node_modules/.package-lock.json`
 *   - yarn : `node_modules/.yarn-state.yml` (yarn 2+) ou `.yarn-integrity` (yarn 1)
 * et applique trois regles :
 *   1. plus d'un gestionnaire dans le depot  -> melange ;
 *   2. arbre pnpm : toute entree doit etre un lien vers `.pnpm/` ou vers un
 *      package du workspace (un vrai dossier est le residu d'un autre outil) ;
 *   3. arbre npm / yarn (hisse) : un meme `nom@version` ne doit pas exister en
 *      copie physique a la racine ET sous un `packages/<x>/node_modules/`.
 *
 * Usage : node packages/ds/scripts/guards/single-manager-tree.mjs
 ********************************************************/

import { existsSync, lstatSync, readFileSync, readdirSync, realpathSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { report } from './lib/baseline.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '../../../..')
const BASELINE_PATH = path.join(__dirname, 'baseline/single-manager-tree.json')

const PNPM_STORE = `${path.sep}node_modules${path.sep}.pnpm${path.sep}`
const NODE_MODULES = `${path.sep}node_modules${path.sep}`

const MARKERS = [
    ['pnpm', '.pnpm'],
    ['pnpm', '.modules.yaml'],
    ['npm', '.package-lock.json'],
    ['yarn', '.yarn-state.yml'],
    ['yarn', '.yarn-integrity']
]

/*********************************************************
 * classifyEntry — regle 2, isolee de toute IO pour le self-test.
 *
 * @returns {string|null} motif du rejet, ou null si l'entree est saine
 ********************************************************/
export function classifyEntry ({ isSymlink, realPath, repoRoot = REPO_ROOT }) {
    if (!isSymlink) return 'copie physique (residu d\'un autre gestionnaire) au lieu d\'un lien pnpm'

    const target = `${realPath}${path.sep}`

    if (target.includes(PNPM_STORE)) return null

    const insidePackages = target.startsWith(path.join(repoRoot, 'packages') + path.sep)

    if (insidePackages && !target.includes(NODE_MODULES)) return null

    return `lien hors magasin pnpm -> ${realPath}`
}

function managersOf (nodeModulesDir) {
    return new Set(MARKERS.filter(([, file]) => existsSync(path.join(nodeModulesDir, file))).map(([name]) => name))
}

function listPackageEntries (nodeModulesDir) {
    const out = []

    let names
    try {
        names = readdirSync(nodeModulesDir)
    } catch {
        return out
    }

    for (const name of names) {
        if (name.startsWith('.')) continue

        const full = path.join(nodeModulesDir, name)

        if (name.startsWith('@') && !lstatSync(full).isSymbolicLink()) {
            for (const scoped of readdirSync(full)) {
                out.push({ id: `${name}/${scoped}`, full: path.join(full, scoped) })
            }
            continue
        }

        out.push({ id: name, full })
    }

    return out
}

function versionOf (dir) {
    try {
        return JSON.parse(readFileSync(path.join(dir, 'package.json'), 'utf8')).version ?? null
    } catch {
        return null
    }
}

/*********************************************************
 * scanRepo — applique les trois regles sur `repoRoot`.
 *
 * @returns {{ violations: Set<string>, detailsById: Map<string,string> }}
 ********************************************************/
export function scanRepo (root = REPO_ROOT) {
    // realpath : un tmpdir macOS (`/var` -> `/private/var`) fausserait la comparaison avec les cibles resolues.
    const repoRoot = realpathSync(root)
    const violations = new Set()
    const detailsById = new Map()
    const flag = (id, detail) => {
        violations.add(id)
        detailsById.set(id, detail)
    }

    const trees = [{ label: '.', dir: path.join(repoRoot, 'node_modules') }]
    const packagesDir = path.join(repoRoot, 'packages')

    if (existsSync(packagesDir)) {
        for (const pkg of readdirSync(packagesDir)) {
            trees.push({ label: `packages/${pkg}`, dir: path.join(packagesDir, pkg, 'node_modules') })
        }
    }

    const present = trees.filter((t) => existsSync(t.dir))
    const perTree = new Map(present.map((t) => [t.label, managersOf(t.dir)]))
    const all = new Set([...perTree.values()].flatMap((s) => [...s]))

    // Regle 1 — un seul gestionnaire dans tout le depot.
    if (all.size > 1) {
        const where = [...perTree].filter(([, s]) => s.size).map(([l, s]) => `${l}: ${[...s].join('+')}`).join(' ; ')

        flag('mixed-managers', `gestionnaires melanges (${[...all].join(', ')}) — ${where}`)
    }

    // Regle 2 — arbre pnpm : que des liens.
    for (const { label, dir } of present) {
        if (!perTree.get(label).has('pnpm')) continue

        for (const { id, full } of listPackageEntries(dir)) {
            let realPath = full
            try {
                realPath = realpathSync(full)
            } catch { /* lien casse : classifyEntry le rejettera */ }

            const reason = classifyEntry({ isSymlink: lstatSync(full).isSymbolicLink(), realPath, repoRoot })

            if (reason) flag(`${label}:${id}`, `${label}/node_modules/${id} — ${reason}`)
        }
    }

    // Regle 3 — arbre hisse : pas de nom@version en double (racine + workspace).
    const rootTree = present.find((t) => t.label === '.')

    if (rootTree && !perTree.get('.').has('pnpm')) {
        const rootVersions = new Map()

        for (const { id, full } of listPackageEntries(rootTree.dir)) {
            if (lstatSync(full).isSymbolicLink()) continue

            rootVersions.set(id, versionOf(full))
        }

        for (const { label, dir } of present) {
            if (label === '.' || perTree.get(label).has('pnpm')) continue

            for (const { id, full } of listPackageEntries(dir)) {
                if (lstatSync(full).isSymbolicLink()) continue

                const version = versionOf(full)

                if (version && rootVersions.get(id) === version) {
                    flag(`dup:${id}@${version}`, `${id}@${version} existe en copie physique a la racine ET dans ${label}/node_modules (deux realpaths, deux modules pour Node — #382)`)
                }
            }
        }
    }

    return { violations, detailsById }
}

function run () {
    const { violations, detailsById } = scanRepo()

    const exitCode = report({
        guardName: 'single-manager-tree (un seul gestionnaire de paquets par arbre)',
        baselinePath: BASELINE_PATH,
        currentIds: violations,
        detailsById,
        fixHint: 'Deux gestionnaires (npm / pnpm / yarn) ont ecrit dans le meme arbre, ou un paquet est installe deux fois. Deux copies de la meme version restent deux modules pour Node, ce qui casse tout paquet a singleton (playwright, vitest, vue). Correctif : `rm -rf node_modules packages/*/node_modules` puis reinstaller avec UN seul outil (`npm ci`). Ne jamais ajouter d\'entree a la baseline de ce garde.'
    })

    process.exit(exitCode)
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
    run()
}
