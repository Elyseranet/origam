/*********************************************************
 * guard-seed-sync.mjs — the committed catalogue must agree with what it was
 * derived from (#1029, #1353, #1703).
 *
 * @description
 * THREE CHANNELS, all static (no DB, no build):
 * @description
 * KIND_EXTRA (#1029) — `kind_extra` is the one column `docs:sync` never
 * rewrites (`RESYNC_POLICY.*.kindExtra`), so its derived keys drift silently.
 * For the keys the policy lists as `checked`, the seed is compared with the
 * component's real API: `exposed[]` against the names `defineExpose({…})`
 * declares in the `.vue` (read with the TypeScript parser, not a regex over
 * text), and `playground.controls[].prop` against the props the entry carries.
 * BASELINED: shrink-only.
 * @description
 * LINKS (#1353) — a relation naming a target that no entry has, a relation whose
 * name resolves to exactly one entry but carries no target, a `parent_slug`
 * naming no entry of its kind. HARD: `docs:sync` settles all three.
 * @description
 * SQL STAMP (#1703) — `db-seed.sql` carries the hash of the fixtures it was
 * dumped from; it must be the hash of the fixtures next to it, otherwise a new
 * database loads a snapshot that lags them. HARD.
 *
 * Run (needs tsx for the TypeScript imports):
 *   tsx --tsconfig ./tsconfig.typeorm.json scripts/guard-seed-sync.mjs
 *   tsx --tsconfig ./tsconfig.typeorm.json scripts/guard-seed-sync.mjs --self-test
 ********************************************************/

import { createRequire } from 'node:module'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { report } from '../../ds/scripts/guards/lib/baseline.mjs'
import { DOC_KINDS } from '../src/consts/db.const.ts'
import { RESYNC_POLICY } from '../src/consts/doc-sync.const.ts'
import { fixtureHashOnDisk, readSeedSqlHash } from './dump-sql.mjs'

const require = createRequire(import.meta.url)
/** @type {import('typescript')} */
const ts = require('typescript')

const scriptDir = dirname(fileURLToPath(import.meta.url))
const repoRoot = resolve(scriptDir, '../../..')
const seedDir = resolve(scriptDir, '../src/assets/seed')
const sqlFile = resolve(scriptDir, '../src/assets/sql/db-seed.sql')
const baselineFile = resolve(scriptDir, 'guard-seed-sync.baseline.json')

/*********************************************************
 * exposedNames
 *
 * @description
 * Names a `.vue` source exposes through `defineExpose({…})`. `null` when the
 * object cannot be read statically (a spread): the caller then skips the
 * component rather than guess.
 ********************************************************/
export function exposedNames (vueSource) {
    const names = new Set()
    let readable = true
    for (const [, body] of vueSource.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)) {
        const sf = ts.createSourceFile('x.ts', body, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS)
        const visit = (node) => {
            if (ts.isCallExpression(node) && ts.isIdentifier(node.expression) && node.expression.text === 'defineExpose') {
                const arg = node.arguments[0]
                if (!arg || !ts.isObjectLiteralExpression(arg)) { readable = false; return }
                for (const p of arg.properties) {
                    if ((ts.isShorthandPropertyAssignment(p) || ts.isPropertyAssignment(p)) && p.name && (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name))) names.add(p.name.text)
                    else readable = false
                }
            }
            ts.forEachChild(node, visit)
        }
        visit(sf)
    }
    return readable ? names : null
}

/*********************************************************
 * scanKindExtra
 *
 * @description
 * `readSource(sourceFile)` returns the `.vue` text. Only the keys the policy
 * lists as `checked` for components are looked at.
 ********************************************************/
export function scanKindExtra (seed, readSource, checked = RESYNC_POLICY.components.kindExtra.checked) {
    const found = []
    for (const record of seed.entries ?? []) {
        const { slug, source_file: sourceFile, kind_extra: extra } = record.entry ?? {}
        const id = `component/${slug}`

        if (checked.includes('exposed') && sourceFile?.endsWith('.vue')) {
            const real = exposedNames(readSource(sourceFile))
            const listed = new Set((extra?.exposed ?? []).map(e => e.name))
            if (real) {
                for (const n of listed) if (!real.has(n)) found.push({ id: `${id}: exposed '${n}' is not in defineExpose`, detail: 'Phantom entry — the component does not expose it.' })
                for (const n of real) if (!listed.has(n)) found.push({ id: `${id}: defineExpose '${n}' is not in exposed`, detail: 'The component exposes it, the catalogue does not say so.' })
            }
        }

        if (checked.includes('playground')) {
            const props = new Set((record.props ?? []).map(p => p.name))
            for (const c of extra?.playground?.controls ?? []) {
                if (c.prop && !props.has(c.prop)) found.push({ id: `${id}: playground control '${c.prop}' is not a prop`, detail: 'The control drives a prop the component does not declare.' })
            }
        }
    }
    return found
}

/*********************************************************
 * scanLinks
 *
 * @description
 * `seeds` is `{ [kind]: seedFile }`. Resolution mirrors `settleCatalogueLinks`
 * (scripts/db-upsert.ts): kind-aware when `to_kind` is set, by exact name or
 * `Origam`-less component name otherwise.
 ********************************************************/
export function scanLinks (seeds) {
    const found = []
    const kindsBySlug = new Map()
    const byName = new Map()
    for (const [kind, seed] of Object.entries(seeds)) {
        for (const { entry } of seed.entries ?? []) {
            kindsBySlug.set(entry.slug, (kindsBySlug.get(entry.slug) ?? new Set()).add(kind))
            byName.set(entry.name, [...(byName.get(entry.name) ?? []), `${kind}/${entry.slug}`])
        }
    }

    for (const [kind, seed] of Object.entries(seeds)) {
        for (const { entry, relations } of seed.entries ?? []) {
            const id = `${kind}/${entry.slug}`
            for (const r of relations ?? []) {
                const kinds = r.to_slug ? kindsBySlug.get(r.to_slug) : undefined
                if (kinds && (!r.to_kind || kinds.has(r.to_kind))) continue
                if (r.to_slug) {
                    found.push({ id: `${id}: ${r.rel_type} → ${r.to_kind ?? '?'}/${r.to_slug}`, detail: 'No entry has this slug.' })
                    continue
                }
                const hits = byName.get(r.to_name) ?? byName.get(String(r.to_name ?? '').replace(/^Origam/, '')) ?? []
                if (hits.length === 1) found.push({ id: `${id}: ${r.rel_type} '${r.to_name}' has no target`, detail: `Resolves to ${hits[0]} — run docs:sync.` })
            }
            // An uncategorised entry keeps its pointer on purpose (settleCatalogueLinks): it is not in the index.
            if (entry.parent_slug && entry.category && !kindsBySlug.get(entry.parent_slug)?.has(kind)) {
                found.push({ id: `${id}: parent_slug '${entry.parent_slug}'`, detail: `No ${kind} has this slug.` })
            }
        }
    }
    return found
}

/** SQL stamp vs fixtures on disk. */
export function checkSqlStamp (sqlText, fixturesHash) {
    const stamped = readSeedSqlHash(sqlText)
    if (stamped === null) return 'db-seed.sql carries no seed_fixture_hash row.'
    if (stamped !== fixturesHash) return `db-seed.sql was dumped from other fixtures (stamp ${stamped.slice(0, 12)}…, fixtures ${fixturesHash.slice(0, 12)}…) — run docs:dump:sql.`
    return null
}

function runSelfTest () {
    const cases = []
    const check = (name, fn) => {
        try { fn(); cases.push({ name, pass: true }) } catch (e) { cases.push({ name, pass: false, error: e.message }) }
    }
    const eq = (a, b, what) => { if (a !== b) throw new Error(`${what} — attendu ${b}, obtenu ${a}`) }

    const vue = (expose) => `<script setup lang="ts">\nconst a = 1\n${expose}\n</script>`
    const rec = (slug, extra, props = []) => ({ entry: { slug, source_file: `x/${slug}.vue`, kind_extra: extra }, props })
    const src = (text) => () => text

    check('defineExpose lu par le parseur (shorthand + cle)', () => {
        const n = exposedNames(vue('defineExpose({ a, b: 1, "c": 2 })'))
        eq([...n].join(','), 'a,b,c', 'noms')
    })
    check('un spread rend la lecture impossible (null), pas devinee', () => {
        eq(exposedNames(vue('defineExpose({ ...x })')), null, 'null')
    })
    check('exposed conforme -> rien', () => {
        const r = scanKindExtra({ entries: [rec('x', { exposed: [{ name: 'a' }] })] }, src(vue('defineExpose({ a })')), ['exposed'])
        eq(r.length, 0, 'findings')
    })
    check('exposed fantome (liste mais non expose) -> rouge', () => {
        const r = scanKindExtra({ entries: [rec('x', { exposed: [{ name: 'a' }, { name: 'effectiveAlign' }] })] }, src(vue('defineExpose({ a })')), ['exposed'])
        eq(r.length, 1, 'findings')
    })
    check('expose mais non liste -> rouge', () => {
        const r = scanKindExtra({ entries: [rec('x', { exposed: [] })] }, src(vue('defineExpose({ a })')), ['exposed'])
        eq(r.length, 1, 'findings')
    })
    check('control de playground sur une prop absente -> rouge ; presente -> vert', () => {
        const ok = scanKindExtra({ entries: [rec('x', { playground: { controls: [{ prop: 'p' }] } }, [{ name: 'p' }])] }, src(''), ['playground'])
        const ko = scanKindExtra({ entries: [rec('x', { playground: { controls: [{ prop: 'ghost' }] } }, [{ name: 'p' }])] }, src(''), ['playground'])
        eq(ok.length, 0, 'conforme')
        eq(ko.length, 1, 'fantome')
    })
    check('une cle non listee dans `checked` n-est pas regardee', () => {
        const r = scanKindExtra({ entries: [rec('x', { exposed: [{ name: 'ghost' }] })] }, src(vue('defineExpose({ a })')), [])
        eq(r.length, 0, 'findings')
    })

    const entry = (slug, extra = {}) => ({ entry: { slug, name: slug.toUpperCase(), ...extra }, relations: extra.relations })
    check('relation vers une cible absente -> rouge', () => {
        const r = scanLinks({ component: { entries: [{ entry: { slug: 'a', name: 'A' }, relations: [{ rel_type: 'family', to_kind: 'component', to_slug: 'nope' }] }] } })
        eq(r.length, 1, 'findings')
    })
    check('relation vers une cible presente (kind conforme) -> vert', () => {
        const r = scanLinks({ component: { entries: [entry('a'), { entry: { slug: 'b', name: 'B' }, relations: [{ rel_type: 'family', to_kind: 'component', to_slug: 'a' }] }] } })
        eq(r.length, 0, 'findings')
    })
    check('meme slug mais autre kind -> rouge', () => {
        const r = scanLinks({ type: { entries: [entry('a')] }, component: { entries: [{ entry: { slug: 'b', name: 'B' }, relations: [{ rel_type: 'family', to_kind: 'component', to_slug: 'a' }] }] } })
        eq(r.length, 1, 'findings')
    })
    check('mention sans cible qui designe UNE entree -> rouge ; sans entree -> vert (texte seul)', () => {
        const mk = (name) => ({ const: { entries: [{ entry: { slug: 'c', name: 'C' }, relations: [{ rel_type: 'used_by', to_slug: null, to_name: name }] }] }, composable: { entries: [{ entry: { slug: 'use-x', name: 'useX' } }] } })
        eq(scanLinks(mk('useX')).length, 1, 'resolvable')
        eq(scanLinks(mk('color.util.ts')).length, 0, 'texte seul')
    })
    check('parent_slug sans tete -> rouge ; avec tete -> vert', () => {
        const mk = (parent, category = 'Cat') => ({ component: { entries: [entry('head'), { entry: { slug: 'kid', name: 'K', category, parent_slug: parent } }] } })
        eq(scanLinks(mk('grids')).length, 1, 'orphelin')
        eq(scanLinks(mk('head')).length, 0, 'conforme')
        eq(scanLinks(mk('grids', '')).length, 0, 'sans categorie : hors index, pointeur conserve')
    })
    check('estampille SQL : egale -> vert ; differente ou absente -> rouge', () => {
        const sql = (h) => `INSERT INTO public.doc_meta (id, key, value) VALUES ('1', 'seed_fixture_hash', '${h}');`
        eq(checkSqlStamp(sql('abc123'), 'abc123'), null, 'egale')
        eq(checkSqlStamp(sql('abc123'), 'def456') === null, false, 'differente')
        eq(checkSqlStamp('-- rien', 'abc123') === null, false, 'absente')
    })

    console.log('─'.repeat(72))
    console.log('Self-test — guard-seed-sync')
    console.log('─'.repeat(72))
    for (const c of cases) console.log(`  ${c.pass ? '✓' : '✗ ROUGE'}  ${c.name}${c.pass ? '' : `\n      ${c.error}`}`)
    const failed = cases.filter(c => !c.pass)
    console.log('')
    if (failed.length > 0) {
        console.log(`✗ ${failed.length}/${cases.length} self-test(s) en echec — le detecteur ne mesure plus ce qu-il pretend mesurer.`)
        process.exit(1)
    }
    console.log(`✓ ${cases.length}/${cases.length} self-test(s) verts — self-test PASSED.`)
    process.exit(0)
}

const invokedDirectly = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)

if (!invokedDirectly) {
    // imported for the scanners — do nothing
} else if (process.argv.includes('--self-test')) {
    runSelfTest()
} else {
    const seeds = {}
    for (const kind of DOC_KINDS) seeds[kind] = JSON.parse(readFileSync(resolve(seedDir, `${kind}.json`), 'utf8'))

    const links = scanLinks(seeds)
    const stampProblem = checkSqlStamp(readFileSync(sqlFile, 'utf8'), fixtureHashOnDisk())
    const kindExtra = scanKindExtra(seeds.component, f => readFileSync(resolve(repoRoot, f), 'utf8'))

    console.log('─'.repeat(70))
    console.log('Guard: seed-sync — links and SQL stamp (hard)')
    console.log('─'.repeat(70))
    if (links.length === 0 && !stampProblem) {
        console.log('PASS — every link resolves, db-seed.sql was dumped from the fixtures next to it.')
        console.log('─'.repeat(70))
    } else {
        for (const l of links.slice(0, 40)) console.log(`  ✗ ${l.id}\n      ${l.detail}`)
        if (links.length > 40) console.log(`  … ${links.length - 40} more`)
        if (stampProblem) console.log(`  ✗ ${stampProblem}`)
        if (links.length) console.log('\nFix: npm run docs:sync -w @origam/marketing, then docs:dump and docs:dump:sql.')
    }

    const kindExtraCode = report({
        guardName: 'seed-sync — kind_extra vs the component API (baselined)',
        baselinePath: baselineFile,
        currentIds: kindExtra.map(r => r.id),
        detailsById: new Map(kindExtra.map(r => [r.id, r.detail])),
        fixHint: 'Correct kind_extra in the seed (docs:dump after an /admin edit, or the playground generator), then delete the matching baseline lines.',
        coverageNote: `Checked keys: ${RESYNC_POLICY.components.kindExtra.checked.join(', ')}.`
    })

    process.exit(links.length > 0 || stampProblem || kindExtraCode !== 0 ? 1 : 0)
}
