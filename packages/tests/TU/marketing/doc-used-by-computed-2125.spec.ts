/********************************************************
 *  #2125 — `used_by` edges of types and enums computed from component props
 ********************************************************/
import ts from 'typescript'
import { describe, expect, it, vi } from 'vitest'

// Entities are decorator-bearing classes: the harness only needs them as table tokens.
vi.mock('../../../marketing/src/server/db/entities', () => {
    const names = ['DocEntry', 'DocProp', 'DocValue', 'DocParam', 'DocReturn', 'DocEmit', 'DocSlot', 'DocExample',
        'DocDirectiveArg', 'DocDirectiveModifier', 'DocRelation']
    return Object.fromEntries(names.map(n => [n, { [n]: class {} }[n]]))
})

import { ingestFull, ingestSrc } from '../../../marketing/scripts/db-upsert'
import { computePropTypeConsumers } from '../../../marketing/scripts/type-consumers.mjs'
import { DocRelation } from '../../../marketing/src/server/db/entities'
import { createDocSyncHarness, docRecord } from './doc-sync-harness'

const edge = (slug: string, propName: string | null, over: Record<string, unknown> = {}) => ({
    position: 0, rel_type: 'used_by', to_kind: 'component', to_slug: slug, to_name: slug, prop_name: propName,
    description_key: null, description_fallback: null, ...over,
})

const OPTS = { collections: [], relations: false, usedByProps: true }

async function setup (manual: Record<string, unknown>[] = []) {
    const db = createDocSyncHarness()
    for (const slug of ['btn', 'chip']) {
        await ingestFull(db.manager as never, docRecord({ kind: 'component', slug, name: slug }))
    }
    await ingestFull(db.manager as never, docRecord({}, { relations: manual }))
    const sync = (relations: Record<string, unknown>[]) =>
        ingestSrc(db.manager as never, docRecord({}, { relations }), OPTS)
    const live = () => db.rows(DocRelation).filter(r => !r.orphaned_at).map(r => `${r.to_slug}.${r.prop_name}:${r.computed}`).sort()
    return { db, sync, live }
}

describe('#2125 computed used_by edges', () => {
    it('orphans a vanished edge and revives it without a duplicate', async () => {
        const { db, sync, live } = await setup()
        await sync([edge('btn', 'color'), edge('chip', 'color')])
        await sync([edge('btn', 'color')])
        expect(live()).toEqual(['btn.color:true'])
        await sync([edge('btn', 'color'), edge('chip', 'color')])
        expect(live()).toEqual(['btn.color:true', 'chip.color:true'])
        expect(db.rows(DocRelation)).toHaveLength(2)
    })

    it('changes nothing on a second run', async () => {
        const { db, sync } = await setup([edge('chip', 'size')])
        await sync([edge('btn', 'color'), edge('chip', 'size')])
        const writes = db.ops.length
        const counts = await sync([edge('btn', 'color'), edge('chip', 'size')])
        expect(db.ops).toHaveLength(writes)
        expect(counts).toMatchObject({ created: 0, updated: 0, orphaned: 0 })
    })

    it('never changes nor hides a hand-written edge, even when the code no longer has it', async () => {
        const { db, sync, live } = await setup([edge('chip', 'size', { to_name: 'Chip' })])
        const before = { ...db.rows(DocRelation)[0] }
        await sync([edge('chip', 'size')])
        await sync([])
        expect(live()).toEqual(['chip.size:false'])
        expect(db.rows(DocRelation)[0]).toEqual(before)
    })

    it('lists a component once when a hand-written edge arrives after the computed one', async () => {
        const { sync, live, db } = await setup()
        await sync([edge('btn', 'color')])
        // Written with another name, so the unique key does not collide: the computed twin must step aside.
        await db.manager.insert(DocRelation as never, { ...edge('btn', 'color', { to_name: 'OrigamBtn' }), entry_id: db.rows(DocRelation)[0].entry_id, computed: false } as never)
        await sync([edge('btn', 'color')])
        expect(live()).toEqual(['btn.color:false'])
    })

    it('keeps one computed edge per component when a second prop appears, then goes back', async () => {
        const { db, sync, live } = await setup()
        await sync([edge('btn', 'color')])
        await sync([edge('btn', null)])
        expect(live()).toEqual(['btn.null:true'])
        await sync([edge('btn', 'color')])
        expect(live()).toEqual(['btn.color:true'])
        expect(db.rows(DocRelation)).toHaveLength(2)
    })

    it('adds nothing for a component a hand-written edge already links through another prop', async () => {
        const { sync, live } = await setup([edge('btn', 'size')])
        await sync([edge('btn', 'color')])
        expect(live()).toEqual(['btn.size:false'])
    })

    it('names the prop only when a single one uses the type', () => {
        const props = (names: string[]) => names.map(name => ({ name, type: { label: 'TSide' } }))
        const found = computePropTypeConsumers([
            { slug: 'btn', name: 'Btn', props: props(['a', 'b', 'c']) },
            { slug: 'chip', name: 'Chip', props: props(['side']) },
        ], new Map())
        expect(found.get('TSide')).toEqual([{ slug: 'btn', name: 'Btn', propName: null }, { slug: 'chip', name: 'Chip', propName: 'side' }])
    })

    it('adds no edge to a component the catalogue does not list', async () => {
        const { sync, live } = await setup()
        await sync([edge('btn-internal', 'color')])
        expect(live()).toEqual([])
    })

    it('follows type aliases down to the enum', () => {
        const sf = ts.createSourceFile('/x.ts', 'export type TDir = `${DIRECTION}`\nexport type TSide = TDir | \'auto\'', ts.ScriptTarget.ES2022, true)
        const decls = new Map(sf.statements.map((s: any) => [s.name.text, s]))
        const found = computePropTypeConsumers([{ slug: 'btn', name: 'Btn', props: [{ name: 'side', type: { label: 'TSide | boolean' } }] }], decls as never)
        const consumer = [{ slug: 'btn', name: 'Btn', propName: 'side' }]
        expect(found.get('TSide')).toEqual(consumer)
        expect(found.get('TDir')).toEqual(consumer)
        expect(found.get('DIRECTION')).toEqual(consumer)
        expect(found.has('auto')).toBe(false)
    })
})
