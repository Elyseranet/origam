/**
 * reference-orphaned.spec.ts — une entrée masquée (`orphaned_at`) n'est jamais servie par l'API publique (#1772).
 *
 * Le cas prod : la ligne EST en base, `orphaned_at` posé par une migration (ex. `use-active`, fusionnée dans
 * `use-state-flag`). Les fixtures ne portent plus ces lignes, si bien qu'un e2e n'exerce que l'entrée absente.
 * Ici les VRAIS handlers lisent une table en mémoire dont le query builder évalue les clauses qu'on lui passe :
 * sans le filtre `e.orphaned_at IS NULL`, la ligne masquée sort, et le test rougit.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('../../../marketing/src/server/db/entities', () => ({
    DocEntry: class DocEntry {}
}))

const dbState = vi.hoisted(() => ({ rows: [] as Record<string, unknown>[] }))

/** Query builder minimal : n'interprète que les clauses que ces routes posent sur `doc_entry`. */
function fakeQueryBuilder () {
    const clauses: { sql: string, params: Record<string, unknown> }[] = []
    const matches = (row: Record<string, unknown>) => clauses.every(({ sql, params }) => sql.split(/\s+AND\s+/).every((part) => {
        const isNull = part.match(/^e\.(\w+) IS NULL$/)
        if (isNull) return row[isNull[1]] == null
        const eq = part.match(/^e\.(\w+) = :(\w+)$/)
        if (eq) return row[eq[1]] === params[eq[2]]
        throw new Error(`clause non interprétée par le faux query builder : ${ part }`)
    }))
    const qb: Record<string, unknown> = {
        where: (sql: string, params = {}) => { clauses.push({ sql, params }); return qb },
        andWhere: (sql: string, params = {}) => { clauses.push({ sql, params }); return qb },
        orderBy: () => qb,
        limit: () => qb,
        getOne: async () => dbState.rows.find(matches) ?? null,
        getMany: async () => dbState.rows.filter(matches)
    }
    return qb
}

vi.mock('../../../marketing/src/utils/db.util', () => ({
    useDb: async () => ({ getRepository: () => ({ createQueryBuilder: fakeQueryBuilder }) }),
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
