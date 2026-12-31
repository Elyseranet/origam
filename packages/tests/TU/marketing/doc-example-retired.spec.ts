/********************************************************
 *  DOC SYNC — a retired example is hidden, an /admin example never is (#2082)
 ********************************************************/

import { describe, expect, it, vi } from 'vitest'

vi.mock('../../../marketing/src/server/db/entities', () => {
    const names = ['DocEntry', 'DocProp', 'DocValue', 'DocParam', 'DocReturn', 'DocEmit', 'DocSlot', 'DocExample',
        'DocDirectiveArg', 'DocDirectiveModifier', 'DocRelation', 'DocCategory', 'DocSyncRun', 'DocMeta', 'Theme']
    return Object.fromEntries(names.map(n => [n, { [n]: class {} }[n]]))
})

import { ingestSrc } from '../../../marketing/scripts/db-upsert'
import { DocExample } from '../../../marketing/src/server/db/entities'
import { syncFixtures } from '../../../marketing/src/utils/doc-fixture-sync.util'
import { createDocSyncHarness, docRecord } from './doc-sync-harness'

const example = (position: number, code: string) => ({ position, code, title_key: null, title_fallback: code, lang: 'vue' })
const record = (...codes: string[]) =>
    docRecord({ kind: 'composable', slug: 'use-x', name: 'useX' }, { examples: codes.map((c, i) => example(i, c)) })

type THarness = ReturnType<typeof createDocSyncHarness>

const paths = {
    'fixture sync': (h: THarness, ...codes: string[]) => syncFixtures(h.manager as never, [record(...codes)] as never),
    'DS re-sync': (h: THarness, ...codes: string[]) => ingestSrc(h.manager as never, record(...codes), { examples: true, collections: [], relations: false }),
}

const shown = (h: THarness) => h.rows(DocExample).filter(r => !r.orphaned_at).map(r => r.code).sort()

describe.each(Object.entries(paths))('%s — examples', (_name, sync) => {
    async function seeded () {
        const h = createDocSyncHarness()
        await sync(h, 'kept', 'retired')
        const { entry_id } = h.rows(DocExample)[0]
        h.rows(DocExample).push({ id: 99, entry_id, ...example(2, 'admin'), edited_by_user: true, orphaned_at: null })
        return h
    }

    it('hides the retired one over two syncs, keeps the /admin one, deletes nothing', async () => {
        const h = await seeded()
        await sync(h, 'kept')
        const second = await sync(h, 'kept')

        expect(shown(h)).toEqual(['admin', 'kept'])
        expect(h.rows(DocExample)).toHaveLength(3)
        expect(second.orphaned).toBe(0)
    })

    it('brings it back when the seeds carry it again', async () => {
        const h = await seeded()
        await sync(h, 'kept')
        await sync(h, 'kept', 'retired')
        expect(shown(h)).toEqual(['admin', 'kept', 'retired'])
    })

    it('never rewrites an /admin row that sits at a source position', async () => {
        const h = await seeded()
        await sync(h, 'kept', 'retired', 'new at the admin position')
        expect(shown(h)).toEqual(['admin', 'kept', 'retired'])
    })
})
