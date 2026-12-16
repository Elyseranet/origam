/********************************************************
 *  DOC SYNC — entries absent from the fixtures are orphaned (#1703)
 *
 *  @description
 *  Two fixture states, played in order on one DB (the shared `origam` DB hit by two worktrees):
 *  the older one carries `use-active`, the newer one has merged it away. After syncing the newer
 *  state the DB must serve only the newer entries; the hash of an older set must never equal a newer one.
 ********************************************************/

import { describe, expect, it, vi } from 'vitest'

// Entities are decorator-bearing classes: the harness only needs them as table tokens.
vi.mock('../../../marketing/src/server/db/entities', () => {
    const names = ['DocEntry', 'DocProp', 'DocValue', 'DocParam', 'DocReturn', 'DocEmit', 'DocSlot', 'DocExample',
        'DocDirectiveArg', 'DocDirectiveModifier', 'DocRelation', 'DocCategory', 'DocSyncRun', 'DocMeta', 'Theme']
    return Object.fromEntries(names.map(n => [n, { [n]: class {} }[n]]))
})

import { DocEntry } from '../../../marketing/src/server/db/entities'
import { fixtureHash, syncFixtures } from '../../../marketing/src/utils/doc-fixture-sync.util'
import { createDocSyncHarness, docRecord } from './doc-sync-harness'

const composable = (slug: string, over = {}) => docRecord({ kind: 'composable', slug, name: slug, ...over })
const live = (h: ReturnType<typeof createDocSyncHarness>) =>
    h.rows(DocEntry).filter(r => r.orphaned_at === null || r.orphaned_at === undefined).map(r => r.slug).sort()

describe('syncFixtures — orphans entries absent from the fixtures (#1703)', () => {
    it('orphans an entry that left the fixtures, never deletes it', async () => {
        const h = createDocSyncHarness()
        await syncFixtures(h.manager as never, [composable('use-active'), composable('use-state-flag')] as never)
        const counts = await syncFixtures(h.manager as never, [composable('use-state-flag')] as never)

        expect(live(h)).toEqual(['use-state-flag'])
        expect(h.rows(DocEntry)).toHaveLength(2)
        expect(counts.orphaned).toBe(1)
    })

    it('un-orphans it when an older fixture set comes back (last sync wins, content matches its hash)', async () => {
        const h = createDocSyncHarness()
        await syncFixtures(h.manager as never, [composable('use-state-flag')] as never)
        await syncFixtures(h.manager as never, [composable('use-active'), composable('use-state-flag')] as never)
        expect(live(h)).toEqual(['use-active', 'use-state-flag'])
    })

    it('keeps an editorial lock and leaves unsampled entries alone when a scope is given', async () => {
        const h = createDocSyncHarness()
        await syncFixtures(h.manager as never, [composable('a'), composable('b'), composable('locked')] as never)
        h.rows(DocEntry).find(r => r.slug === 'locked')!.edited_by_user = true

        await syncFixtures(h.manager as never, [composable('a')] as never, [composable('a'), composable('b')] as never)
        expect(live(h)).toEqual(['a', 'b', 'locked'])

        await syncFixtures(h.manager as never, [composable('a')] as never)
        expect(live(h)).toEqual(['a', 'locked'])
    })

    it('does not touch a kind the fixtures do not carry', async () => {
        const h = createDocSyncHarness()
        await syncFixtures(h.manager as never, [docRecord({ kind: 'enum', slug: 'e' })] as never)
        await syncFixtures(h.manager as never, [composable('a')] as never)
        expect(live(h)).toEqual(['a', 'e'])
    })
})

describe('fixtureHash', () => {
    it('differs when the fixtures differ, and is stable for the same set', () => {
        const a = { composable: '{"entries":[1]}' }
        expect(fixtureHash(a)).toBe(fixtureHash({ ...a }))
        expect(fixtureHash(a)).not.toBe(fixtureHash({ composable: '{"entries":[2]}' }))
    })
})
