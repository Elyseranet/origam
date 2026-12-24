#!/usr/bin/env node
/*********************************************************
 * Garde — parite des overrides entre pnpm, npm et yarn (#1954)
 *
 * @description
 * Le depot declare ses surcharges de dependances en TROIS endroits, un par
 * gestionnaire : `pnpm.overrides`, `overrides` (npm) et `resolutions` (yarn 4).
 * Rien ne les relie : une surcharge posee pour une advisory et oubliee dans
 * l'un des deux miroirs laisse la version vulnerable installee sous cet
 * outil, sans le moindre message.
 *
 * @description
 * REGLES.
 *   1. `overrides` contient les cles de `pnpm.overrides` SAUF `NPM_EXCEPTIONS`,
 *      memes valeurs, plus les surcharges imbriquees de `NESTED_OVERRIDES`
 *      (rien d'autre).
 *   2. `resolutions` contient toutes les cles de `pnpm.overrides` SAUF les cles
 *      a plage (`nom@N`) — memes valeurs — PLUS les miroirs par descripteur de
 *      `YARN_DESCRIPTOR_MIRRORS` (aucune autre cle en plus).
 *
 * @description
 * EXCEPTION YARN, mesuree dans le code de berry (`reduceDependency`, CorePlugin) :
 * une cle `nom@plage` ne s'applique que si le descripteur de la dependance est
 * IDENTIQUE (`descriptorHash`), pas si les plages s'intersectent. `vite@5`
 * ne toucherait qu'une dependance declaree litteralement `5`, jamais `^5.0.0`.
 * La cle n'est donc pas exprimable telle quelle : elle est listee ici, pas copiee.
 *
 * @description
 * MIROIR PAR DESCRIPTEUR. Quand la plage declaree par le dependant est connue
 * (`@mapbox/node-pre-gyp` declare `tar: ^7.4.0`), la cle yarn `tar@npm:^7.4.0`
 * EST identique au descripteur et s'applique. Seuls les miroirs de
 * `YARN_DESCRIPTOR_MIRRORS` sont acceptes — ceux que `yarn npm audit` (CI,
 * job `other-managers`) a releves comme high/critical. Si le dependant change
 * sa plage, le miroir tombe en silence : l'audit yarn est le filet.
 *
 * @description
 * EXCEPTION NPM, mesuree (npm 10.9.7, #1954) : npm applique une cle `nom@plage`
 * par INTERSECTION de plages. Le peer de `@vitejs/plugin-vue`
 * (`^5 || ^6 || ^7 || ^8`) rencontre `vite@7` en premier et est reecrit en
 * `^7.3.7` : ERESOLVE contre le `vite ^8` du DS. Sans ces deux cles l'arbre
 * npm ne contient que vite 8.4.4 (>= plancher `vite@8`), donc rien n'est perdu.
 *
 * Usage : node packages/ds/scripts/guards/overrides-parity.mjs
 ********************************************************/

import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { report } from './lib/baseline.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '../../../..')

/** Surcharges imbriquees npm sans equivalent pnpm (peer strict d'npm, mesure #1954). */
export const NESTED_OVERRIDES = ['typeorm-naming-strategies', 'unbuild']

/** Cles `pnpm.overrides` que npm ne peut pas recevoir (voir en-tete). */
export const NPM_EXCEPTIONS = ['vite@5', 'vite@7']

/** Cle pnpm a plage -> descripteur yarn exact (plage declaree par le dependant). */
export const YARN_DESCRIPTOR_MIRRORS = { 'tar@7': 'tar@npm:^7.4.0', 'css-select@6': 'css-select@npm:^6.0.0' }

/** Une cle `nom@plage` (le `@` de tete d'un scope ne compte pas). */
export const isRangeScoped = (key) => key.indexOf('@', 1) > 0

/*********************************************************
 * checkParity
 *
 * @description
 * Pur : prend le contenu du package.json racine, rend la liste des ecarts.
 ********************************************************/
export function checkParity (pkg) {
    const source = pkg.pnpm?.overrides ?? {}
    const npm = pkg.overrides ?? {}
    const yarn = pkg.resolutions ?? {}
    const problems = []

    const compare = (label, actual, expected) => {
        for (const [key, value] of Object.entries(expected)) {
            if (!(key in actual)) problems.push(`${label}: cle manquante ${key}`)
            else if (actual[key] !== value) problems.push(`${label}: ${key} = ${JSON.stringify(actual[key])}, attendu ${JSON.stringify(value)}`)
        }
        for (const key of Object.keys(actual)) {
            if (!(key in expected)) problems.push(`${label}: cle en trop ${key}`)
        }
    }

    const npmExpected = Object.fromEntries(Object.entries(source).filter(([key]) => !NPM_EXCEPTIONS.includes(key)))
    for (const name of NESTED_OVERRIDES) {
        if (!(name in npm)) problems.push(`overrides: surcharge imbriquee manquante ${name}`)
        else npmExpected[name] = npm[name]
    }
    compare('overrides', npm, npmExpected)

    const yarnExpected = Object.fromEntries(Object.entries(source).filter(([key]) => !isRangeScoped(key)))
    for (const [key, descriptor] of Object.entries(YARN_DESCRIPTOR_MIRRORS)) {
        if (!(key in source)) problems.push(`resolutions: miroir ${descriptor} sans cle pnpm ${key}`)
        else yarnExpected[descriptor] = source[key]
    }
    compare('resolutions', yarn, yarnExpected)

    return problems
}

function run () {
    const pkg = JSON.parse(readFileSync(path.join(REPO_ROOT, 'package.json'), 'utf8'))
    const problems = checkParity(pkg)

    process.exit(report({
        guardName: 'overrides-parity (pnpm.overrides = overrides = resolutions)',
        baselinePath: path.join(__dirname, 'baseline/overrides-parity.json'),
        currentIds: new Set(problems),
        fixHint: 'Reporter la surcharge dans `pnpm.overrides`, `overrides` ET `resolutions` (sauf cle a plage cote yarn). Ne jamais baseliner.'
    }))
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url))) {
    run()
}
