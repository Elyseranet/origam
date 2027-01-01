/**
 * doc-sync-jsdoc-borrow.spec.ts — la description vide reprend la JSDoc du DS,
 * un texte éditorial n'est jamais écrasé (#1687).
 */
import { resolve } from 'node:path'
import { describe, expect, it, vi } from 'vitest'

// Les décorateurs TypeORM ne s'évaluent pas sous vitest : les entités sont de simples jetons.
vi.mock('../../../marketing/src/server/db/entities/index.ts', () => Object.fromEntries(
    ['DocDirectiveArg', 'DocDirectiveModifier', 'DocEmit', 'DocEntry', 'DocExample', 'DocParam', 'DocProp', 'DocRelation', 'DocReturn', 'DocSlot', 'DocValue']
        .map(name => [name, { [name]: class {} }[name]]),
))

import { ingestSrc } from '../../../marketing/scripts/db-upsert'
import { mapDoc } from '../../../marketing/scripts/doc-to-rows'
import { createProgram, extractFile } from '../../../marketing/scripts/extract.mjs'
import { extractComponents } from '../../../marketing/scripts/extract-vue.mjs'
import { DocProp } from '../../../marketing/src/server/db/entities/index.ts'
import { borrowDescription, serializeBorrowed } from '~/utils/jsdoc-borrow.util'
import { parseJsDocBlock } from '~/utils/jsdoc-block.util'
import { translationSourceHash } from '~/utils/reference-translation.util'
import { createDocSyncHarness, docRecord } from './doc-sync-harness'

const prop = (jsdoc: string) => ({ position: 0, name: 'color', description_fallback: null, jsdoc })

describe('reprise de la JSDoc dans une description', () => {
    const sync = async (harness: ReturnType<typeof createDocSyncHarness>, borrowed: Set<string>, jsdoc: string) => {
        harness.ops.length = 0
        await ingestSrc(harness.manager as never, docRecord({}, { props: [prop(jsdoc)] }), { collections: ['props'], relations: false, borrowed })
        return harness.rows(DocProp)[0]!
    }

    it('remplit une description vide, suit la JSDoc corrigée, et ne change rien la fois suivante', async () => {
        const harness = createDocSyncHarness()
        const borrowed = new Set<string>()
        await sync(harness, borrowed, '')
        expect((await sync(harness, borrowed, 'First.')).description_fallback).toBe('First.')
        expect((await sync(harness, borrowed, 'Fixed.')).description_fallback).toBe('Fixed.')
        expect(borrowed).toEqual(new Set([translationSourceHash('First.'), translationSourceHash('Fixed.')]))
        await sync(harness, borrowed, 'Fixed.')
        expect(harness.ops).toEqual([])
    })

    it('ne touche ni un texte éditorial ni une ligne éditée à la main', () => {
        const borrowed = new Set([translationSourceHash('Borrowed.')])
        expect(borrowDescription({ description_fallback: 'Editorial.' }, 'New.', borrowed)).toEqual({})
        expect(borrowDescription({ description_fallback: 'Borrowed.', edited_by_user: true }, 'New.', borrowed)).toEqual({})
        expect(borrowDescription({ description_fallback: '', edited_by_user: true }, 'New.', borrowed)).toEqual({})
        expect(borrowDescription({ description_fallback: 'Borrowed.' }, 'New.', borrowed)).toEqual({ description_fallback: 'New.' })
    })

    it('écrit des empreintes triées, une par ligne', () => {
        expect(serializeBorrowed(new Set(['b', 'a']))).toBe('[\n  "a",\n  "b"\n]\n')
    })
})

describe('JSDoc lue à la source', () => {
    it('@remarks n\'est pas repris ; @param et @returns le sont', () => {
        const block = parseJsDocBlock(`/*********************************************************
 * useX
 *
 * @description
 * Shown.
 *
 * @remarks
 * Maintainer only.
 * @param {string} [name='a'] - The name.
 * @returns The thing.
 ********************************************************/`)

        expect(block.description).toBe('Shown.')
        expect(block.params).toEqual({ name: 'The name.' })
        expect(block.returns).toBe('The thing.')
    })

    it('un util porte les textes de ses paramètres et de son retour jusqu\'aux lignes', () => {
        const { program, checker } = createProgram()
        const file = resolve(__dirname, '../../../ds/src/utils/Commons/commons.util.ts')
        const [util] = extractFile('utils', file, program, checker).filter((u: any) => u.params.some((p: any) => p.jsdoc) && u.returnsJsdoc)
        const record = mapDoc('util', { ...util, returns: { type: util.returnType } })

        expect(record.params.some((p: any) => p.jsdoc)).toBe(true)
        expect(record.returns[0].jsdoc).toBeTruthy()
    }, 60000)

    it('un composant porte la JSDoc de sa fiche, de ses props et de ses slots', () => {
        const { program, checker } = createProgram()
        const components = extractComponents(program, checker)

        expect(components.filter((c: any) => c.slots.some((s: any) => s.jsdoc)).length).toBeGreaterThan(100)
        expect(components.filter((c: any) => c.jsdoc).length).toBeGreaterThan(20)
        expect(components.flatMap((c: any) => c.props).filter((p: any) => p.jsdoc).length).toBeGreaterThan(8000)
    }, 60000)
})
