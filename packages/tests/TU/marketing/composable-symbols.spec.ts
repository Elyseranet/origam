/**
 * #602 #603 #604 — every exported symbol of a composable file is a section of its page: the twins
 * (`createX` / `provideX`) and the helpers, keyed (file, name); the test-only hooks are left out.
 */
import { describe, expect, it } from 'vitest'

import { composableOfFile, isTestHook } from '../../../marketing/scripts/extract.mjs'
import seed from '../../../marketing/src/assets/seed/composable.json'

const result = (name: string, extra: Record<string, unknown> = {}) => ({
    name, signature: `function ${name}(a: number): string`, jsdoc: `Does ${name}.\n\nMore.`,
    params: [{ name: 'a', type: 'number', required: true, defaultValue: undefined }],
    returnType: 'string', returns: [], jsdocExamples: [{ title: 'T', code: `${name}(1)`, lang: 'ts' }], ...extra,
})

describe('composableOfFile — symbols of the file', () => {
    const entry = composableOfFile('/x/DataTable/group.composable.ts', [
        result('createGroupBy'), result('useGroupBy'), result('provideGroupBy'), result('__clearGroupCache'), result('resetGroupForTesting'),
    ])

    it('keeps the `use…` export as the primary and lists the other exports as symbols', () => {
        expect(entry.name).toBe('useGroupBy')
        expect(entry.symbols.map((s: { name: string }) => s.name)).toEqual(['createGroupBy', 'provideGroupBy'])
    })

    it('carries description, signature, params, returns and examples of each symbol', () => {
        const [twin] = entry.symbols
        expect(twin.description).toBe('Does createGroupBy.')
        expect(twin.signature).toContain('createGroupBy')
        expect(twin.params).toEqual([{ name: 'a', type: 'number', required: true, default_value: null }])
        expect(twin.returns).toEqual([{ name: null, type: 'string' }])
        expect(twin.examples).toEqual([{ title: 'T', code: 'createGroupBy(1)', lang: 'ts' }])
    })

    it('leaves the test-only hooks out', () => {
        expect(isTestHook('__clearQrCodeCache')).toBe(true)
        expect(isTestHook('_resetThemeForTesting')).toBe(true)
        expect(isTestHook('resetCodeHighlighterForTesting')).toBe(true)
        expect(isTestHook('resolveHeightPx')).toBe(false)
    })

    it('has no `symbols` key when the file exports nothing else', () => {
        expect('symbols' in composableOfFile('/x/A/a.composable.ts', [result('useA')])!).toBe(false)
    })
})

describe('the seed (built from the real code)', () => {
    const entries = (seed as { entries: Array<{ entry: { slug: string, kind_extra: { symbols?: Array<{ name: string, description: string }> } | null } }> }).entries
    const symbolsOf = (slug: string) => entries.find(e => e.entry.slug === slug)?.entry.kind_extra?.symbols?.map(s => s.name)

    it('has a page for the DataTable files that a slug twin used to shadow', () => {
        expect(symbolsOf('use-data-table-group')).toEqual(['createGroupBy', 'provideGroupBy'])
        expect(entries.some(e => e.entry.slug === 'use-data-table-items')).toBe(true)
        expect(symbolsOf('use-group')).toBeUndefined() // the Commons twin keeps the bare slug and its own symbols
    })

    it('gives every listed symbol a description', () => {
        const missing = entries.flatMap(e => (e.entry.kind_extra?.symbols ?? []).filter(s => !s.description).map(s => `${e.entry.slug}#${s.name}`))
        expect(missing).toEqual([])
    })
})
