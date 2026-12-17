#!/usr/bin/env node
/*********************************************************
 * Self-test — vrt-lockstep (#606)
 *
 * @description
 * Un garde qui ne signale rien est indiscernable d'un garde qui ne mesure
 * rien. Ce fichier est le temoin : des textes dont on SAIT ce que
 * l'extraction doit en tirer, et des cas ou elle doit voir la DIVERGENCE.
 *
 * Run: `node packages/ds/scripts/guards/lib/vrt-lockstep.selftest.mjs`
 ********************************************************/
import {
    playwrightVersionFromLock,
    extractJobBlock,
    imageVersionFromJob,
    npmStepsFromJob,
    npmStepsFromDockerScript,
    PLUMBING_PREFIXES,
    isPlumbing
} from './vrt-lockstep.mjs'

const YML = [
    'jobs:',
    '  build:',
    '    runs-on: ubuntu-latest',
    '    steps:',
    '      - run: npm run build -w origam',
    '  vrt:',
    '    name: Visual regression',
    '    container:',
    '      image: mcr.microsoft.com/playwright:v1.59.1-jammy',
    '    steps:',
    '      - uses: actions/checkout@v7',
    '      - name: Install',
    '        run: npm ci',
    '      - name: Build',
    '        run: npm run build:bench -w @origam/playground',
    '      - name: Run',
    '        run: npm exec -w @origam/tests -- playwright test --config=playwright.vrt.config.ts',
    '  after:',
    '    runs-on: ubuntu-latest'
].join('\n')

const SH = [
    'CONTAINER_CMD=\'',
    'set -euo pipefail',
    'npm ci',
    'npm run build:bench -w @origam/playground',
    '\'',
    '',
    'if [ "$MODE" = "update" ]; then',
    '    CONTAINER_CMD+=\'npm exec -w @origam/tests -- playwright test --config=playwright.vrt.config.ts --update-snapshots\'',
    'else',
    '    CONTAINER_CMD+=\'npm exec -w @origam/tests -- playwright test --config=playwright.vrt.config.ts\'',
    'fi'
].join('\n')

const EXPECTED = [
    'npm ci',
    'npm run build:bench -w @origam/playground',
    'npm exec -w @origam/tests -- playwright test --config=playwright.vrt.config.ts'
]

const lock = (entries) => JSON.stringify({ packages: Object.fromEntries(Object.entries(entries).map(([k, version]) => [k, { version }])) })

let failures = 0

/** Compare deux valeurs serialisees et compte l'ecart. */
function check (label, actual, expected) {
    const a = JSON.stringify(actual)
    const e = JSON.stringify(expected)

    if (a === e) return

    console.error(`✘ ${label}\n    attendu : ${e}\n    obtenu  : ${a}`)
    failures++
}

/*********************************************************
 * RAPPEL — les formes qui doivent etre lues correctement
 ********************************************************/
const job = extractJobBlock(YML, 'vrt')

check('le bloc du job `vrt` s\'arrete avant le job suivant', job !== null && !job.includes('after:'), true)
check('le bloc du job `vrt` n\'avale pas le job precedent', job !== null && !job.includes('npm run build -w origam'), true)
check('version de l\'image du job', imageVersionFromJob(job), '1.59.1')
check('commandes npm du job, dans l\'ordre', npmStepsFromJob(job), EXPECTED)
check('commandes npm du script, mode test', npmStepsFromDockerScript(SH, 'test'), EXPECTED)
check('commandes npm du script, mode update', npmStepsFromDockerScript(SH, 'update'), [
    EXPECTED[0],
    EXPECTED[1],
    `${EXPECTED[2]} --update-snapshots`
])
check('version verrouillee dans le lockfile', playwrightVersionFromLock(lock({ 'node_modules/@playwright/test': '1.59.1' })).versions, ['1.59.1'])

/*********************************************************
 * PRECISION — les divergences que l'extraction doit rendre VISIBLES
 *
 * @description
 * C'est la moitie qui compte. Un extracteur qui normalise tout finirait
 * par declarer identiques deux surfaces qui ont diverge, et le garde
 * deviendrait le faux vert qu'il est cense empecher.
 ********************************************************/
const DRIFTED_YML = YML.replace('v1.59.1-jammy', 'v1.60.0-jammy')
check('une image qui derive est vue', imageVersionFromJob(extractJobBlock(DRIFTED_YML, 'vrt')), '1.60.0')

const DEAD_STEP_SH = SH.replace('npm run build:bench -w @origam/playground', 'npm run tokens:build -w origam\nnpm run build:bench -w @origam/playground')
check('une etape en trop dans le script est vue', npmStepsFromDockerScript(DEAD_STEP_SH, 'test'), [
    EXPECTED[0],
    'npm run tokens:build -w origam',
    EXPECTED[1],
    EXPECTED[2]
])

const REORDERED_YML = YML
    .replace('        run: npm ci', '        run: npm run build:bench -w @origam/playground')
    .replace('        run: npm run build:bench -w @origam/playground\n      - name: Run', '        run: npm ci\n      - name: Run')
check('un ordre inverse est vu', npmStepsFromJob(extractJobBlock(REORDERED_YML, 'vrt'))[0], 'npm run build:bench -w @origam/playground')

const MULTILINE_YML = YML.replace(
    '        run: npm ci',
    '        run: |\n          npm ci'
)
check('la forme `run: |` est lue comme la forme en ligne', npmStepsFromJob(extractJobBlock(MULTILINE_YML, 'vrt')), EXPECTED)

check('deux versions de playwright dans le lockfile sont toutes deux vues',
    playwrightVersionFromLock(lock({ 'node_modules/@playwright/test': '1.59.1', 'packages/tests/node_modules/@playwright/test': '1.60.0' })).versions,
    ['1.59.1', '1.60.0'])

/*********************************************************
 * PLOMBERIE — l'exclusion doit etre etroite, et le rester
 *
 * @description
 * `npm config set cache` n'a pas d'equivalent en commande cote CI
 * (c'est le `cache: npm` de setup-node) : le comparer rougirait en
 * permanence sur deux surfaces alignees. Mais l'exclusion doit s'arreter
 * la — d'ou le cas negatif : un `npm config set` est ecarte, un
 * `npm ci` reste compare. Elargir la liste pour faire taire un rouge
 * fabriquerait le faux vert que le garde existe pour empecher.
 ********************************************************/
check('la liste d\'exclusion n\'a qu\'une entree', PLUMBING_PREFIXES, ['npm config set '])
check('`npm config set cache` est de la plomberie', isPlumbing('npm config set cache /npm-cache'), true)
check('`npm ci` n\'en est PAS', isPlumbing('npm ci'), false)
check('`npm run tokens:build -w origam` n\'en est PAS', isPlumbing('npm run tokens:build -w origam'), false)

const PLUMBED_SH = SH.replace(
    'npm ci',
    'npm config set cache /npm-cache\nnpm ci'
)
check('la plomberie du script ne cree pas de fausse divergence',
    npmStepsFromDockerScript(PLUMBED_SH, 'test'), EXPECTED)

const total = 18

if (failures) {
    console.error(`\nvrt-lockstep self-test : ${failures}/${total} cas en echec.`)
    process.exit(1)
}

console.log(`✔ vrt-lockstep self-test : ${total}/${total} cas (7 rappel, 6 precision, 5 plomberie).`)
