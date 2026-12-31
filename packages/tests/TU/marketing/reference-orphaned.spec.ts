/**
 * reference-orphaned.spec.ts — une entrée masquée (`orphaned_at`) n'est jamais servie par l'API publique (#1772).
 *
 * Le cas prod : la ligne EST en base, `orphaned_at` posé par une migration (ex. `use-active`, fusionnée dans
 * `use-state-flag`). Les fixtures ne portent plus ces lignes, si bien qu'un e2e n'exerce que l'entrée absente.
 * Ici les VRAIS handlers lisent une table en mémoire dont le query builder évalue les clauses qu'on lui passe :
 * sans le filtre `e.orphaned_at IS NULL`, la ligne masquée sort, et le test rougit.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../../../marketing/src/server/db/entities', () => Object.fromEntries([
    'DocEntry', 'DocProp', 'DocEmit', 'DocSlot', 'DocExample', 'DocValue', 'DocParam', 'DocReturn',
    'DocDirectiveArg', 'DocDirectiveModifier', 'DocRelation', 'DocTranslation'
].map(name => [name, { entity: name }])))

const dbState = vi.hoisted(() => ({ rows: [] as Record<string, unknown>[], children: {} as Record<string, Record<string, unknown>[]> }))

/** Query builder minimal : n'interprète que les clauses que ces routes posent sur `doc_entry` et ses tables filles. */
function fakeQueryBuilder (rows: () => Record<string, unknown>[]) {
    const clauses: { sql: string, params: Record<string, unknown> }[] = []
    const matches = (row: Record<string, unknown>) => clauses.every(({ sql, params }) => sql.split(/\s+AND\s+/).every((part) => {
        const isNull = part.match(/^[er]\.(\w+) IS NULL$/)
        if (isNull) return row[isNull[1]] == null
        const eq = part.match(/^[er]\.(\w+) = :(\w+)$/)
        if (eq) return row[eq[1]] === params[eq[2]]
        throw new Error(`clause non interprétée par le faux query builder : ${ part }`)
    }))
    const qb: Record<string, unknown> = {
        where: (sql: string, params = {}) => { clauses.push({ sql, params }); return qb },
        andWhere: (sql: string, params = {}) => { clauses.push({ sql, params }); return qb },
        orderBy: () => qb,
        limit: () => qb,
        getOne: async () => rows().find(matches) ?? null,
        getMany: async () => rows().filter(matches)
    }
    return qb
}

vi.mock('../../../marketing/src/utils/db.util', () => ({
    useDb: async () => ({ getRepository: ({ entity }: { entity: string }) => ({
        createQueryBuilder: () => fakeQueryBuilder(() => entity === 'DocEntry' ? dbState.rows : dbState.children[entity] ?? [])
    }) }),
    isDbConfigured: () => true,
    pingDb: async () => true
}))

vi.mock('../../../marketing/src/utils/reference-validation.util', () => ({
    assertKind: () => undefined,
    assertSlug: () => undefined
}))

const ORPHANED = { id: 'e1', kind: 'composable', slug: 'use-active', name: 'useActive', orphaned_at: new Date('2026-12-07') }

async function load (path: 'doc' | 'catalog') {
    let handler: (event: unknown) => Promise<unknown> = async () => undefined
    vi.stubGlobal('defineCachedEventHandler', (h: typeof handler) => { handler = h; return h })
    vi.stubGlobal('defineEventHandler', (h: typeof handler) => h)
    vi.stubGlobal('getRouterParam', (e: { params: Record<string, string> }, n: string) => e.params[n])
    vi.stubGlobal('getQuery', (e: { query: Record<string, unknown> }) => e.query)
    vi.stubGlobal('createError', (o: { statusMessage: string }) => Object.assign(new Error(o.statusMessage), o))
    vi.resetModules()
    if (path === 'doc') await import('../../../marketing/src/server/api/reference/[kind]/[slug].get')
    else await import('../../../marketing/src/server/api/reference/[kind].get')
    return handler
}

beforeEach(() => {
    dbState.rows = [ORPHANED]
    dbState.children = {}
})

afterEach(() => {
    vi.unstubAllGlobals()
})

describe('entrée masquée (orphaned_at) présente en base', () => {
    it('la fiche répond 404', async () => {
        const handler = await load('doc')
        await expect(handler({ params: { kind: 'composable', slug: 'use-active' }, query: {} })).rejects.toMatchObject({ statusCode: 404 })
    })

    it('la liste ne la renvoie pas', async () => {
        const handler = await load('catalog')
        expect(await handler({ params: { kind: 'composable' }, query: {} })).toEqual([])
    })

    it('la liste ne la renvoie pas non plus avec ?orphaned=1 (paramètre public retiré)', async () => {
        const handler = await load('catalog')
        expect(await handler({ params: { kind: 'composable' }, query: { orphaned: '1' } })).toEqual([])
    })
})

describe('élément retiré du DS (orphaned_at sur une table fille) — #2079', () => {
    it.each([
        ['component', ['DocProp', 'DocEmit', 'DocSlot', 'DocExample']],
        ['interface', ['DocProp']],
        ['composable', ['DocParam', 'DocReturn', 'DocExample']],
        ['util', ['DocParam', 'DocReturn']],
        ['directive', ['DocDirectiveArg', 'DocDirectiveModifier']],
        ['const', ['DocValue']],
        ['enum', ['DocValue']],
        ['type', ['DocValue']]
    ])('la fiche %s sert l\'élément vivant et jamais l\'élément retiré', async (kind, entities) => {
        dbState.rows = [{ id: 'e1', kind, slug: 'x', name: 'x', definition: '', orphaned_at: null }]
        const row = (text: string, orphaned_at: Date | null) => ({ entry_id: 'e1', name: text, code: text, slot: text, event: text, value: text, type_label: text, orphaned_at })
        dbState.children = Object.fromEntries(entities.map(e => [e, [row(`live${ e }`, null), row(`removed${ e }`, new Date('2026-12-07'))]]))

        const handler = await load('doc')
        const doc = JSON.stringify(await handler({ params: { kind, slug: 'x' }, query: {} }))

        for (const e of entities) expect(doc).toContain(`live${ e }`)
        expect(doc).not.toContain('removed')
    })
})
