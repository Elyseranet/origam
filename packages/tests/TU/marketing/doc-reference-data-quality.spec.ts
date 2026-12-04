// Pins the data quality of the committed API-Reference fixtures (#1699, #1694, #1762, #1633, #1746).
// The fixtures are GENERATED (docs-fixtures pipeline); these specs read them, they never edit them.

import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { describe, expect, it } from 'vitest'

import { mapComposableDoc } from '~/utils/reference-mappers.util'

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '../../../..')
const MARKETING = resolve(REPO_ROOT, 'packages/marketing/src/assets')

interface IFixtureRecord {
    entry: Record<string, any>
    examples: Array<{ code: string }>
}

const loadKind = (kind: string): IFixtureRecord[] => JSON.parse(readFileSync(resolve(MARKETING, `seed/${kind}.json`), 'utf8')).entries
const components = loadKind('component')
const composables = loadKind('composable')
const bySlug = (records: IFixtureRecord[], slug: string) => records.find(record => record.entry.slug === slug)!

describe('#1699 — component entries', () => {
    it('Btn carries a real description and story URL, not the admin test data', () => {
        const { entry } = bySlug(components, 'btn')
        expect(entry.description_fallback).not.toBe('test camel')
        expect(entry.description_fallback.length).toBeGreaterThan(30)
        expect(entry.story_url).not.toContain('example.com')
    })

    it('has no « Surface » category left next to « Overlay & Surface »', () => {
        const categories = new Set(components.map(record => record.entry.category))
        expect(categories.has('Surface')).toBe(false)
        expect(categories.has('Overlay & Surface')).toBe(true)
    })

    it('every component description key has its French translation (nothing left in English on /fr)', () => {
        const fr = JSON.parse(readFileSync(resolve(MARKETING, 'locales/fr.json'), 'utf8'))
        const missing = components
            .map(record => record.entry.description_key as string | null)
            .filter((key): key is string => !!key)
            .filter(key => key.split('.').reduce((node: any, part) => node?.[part], fr) === undefined)
        expect(missing).toEqual([])
    })
})

describe('#1694 — composable entries', () => {
    it('carries no `use-use-*` twin: the three files that already start with `use-` each give one entry', () => {
        expect(composables.filter(record => record.entry.slug.startsWith('use-use-')).map(record => record.entry.slug)).toEqual([])
        for (const name of ['useAudioPlayer', 'useMediaPlayer', 'useWaveform']) {
            expect(composables.filter(record => record.entry.name === name).map(record => record.entry.slug)).toHaveLength(1)
        }
    })
})

describe('#1762 — chart categories', () => {
    it('no chart-* component is left without a category', () => {
        expect(components.filter(record => record.entry.slug.startsWith('chart-') && !record.entry.category).map(record => record.entry.slug)).toEqual([])
    })
})

describe('#1633 — composable source files', () => {
    it('every composable that names a source file names one that exists, with its real casing', () => {
        const named = composables.filter(record => record.entry.source_file)
        expect(named.length).toBeGreaterThan(100)
        expect(named.filter(record => !existsSync(resolve(REPO_ROOT, record.entry.source_file))).map(record => record.entry.source_file)).toEqual([])
        expect(bySlug(composables, 'use-color-effect').entry.source_file).toBe('packages/ds/src/composables/Commons/colorEffect.composable.ts')
    })
})

describe('#1633 — composable fiche source link', () => {
    const children = { params: [], returns: [], examples: [], relations: [] } as any

    it('the mapper hands the page the extracted path, so the link is never recomposed from the name', () => {
        const doc = mapComposableDoc({ slug: 'use-color-effect', name: 'useColorEffect', source_file: 'packages/ds/src/composables/Commons/colorEffect.composable.ts' }, children)
        expect(doc.sourceFile).toBe('packages/ds/src/composables/Commons/colorEffect.composable.ts')
    })

    it('a composable whose file is gone has no source path (and so no link)', () => {
        expect(mapComposableDoc({ slug: 'use-active', name: 'useActive', source_file: null }, children).sourceFile).toBeUndefined()
    })
})

describe('#1746 — Badge examples', () => {
    it('paint the fill with `bg-color`, never with `color` (which is the text colour)', () => {
        const codes = bySlug(components, 'badge').examples.map(example => example.code)
        expect(codes.filter(code => /<origam-badge[^>]* color="/.test(code))).toEqual([])
        expect(codes.some(code => /<origam-badge[^>]* bg-color="danger"/.test(code))).toBe(true)
    })
})
