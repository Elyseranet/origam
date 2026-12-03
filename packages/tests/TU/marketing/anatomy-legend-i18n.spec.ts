// #1739 — the anatomy legend reads `components.<slug>.anatomy.<part>` through
// `t(item.descriptionKey, item.descriptionFallback)`. Every key the seed names
// must resolve in `fr.json` (else /fr shows the English fallback), and must NOT
// exist in `en.json` (an EN value would win over the editable DB fallback).

import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const MARKETING = resolve(__dirname, '../../../marketing/src/assets')
const read = (path: string) => JSON.parse(readFileSync(resolve(MARKETING, path), 'utf8'))

const lookup = (messages: Record<string, unknown>, key: string): unknown =>
    key.split('.').reduce<unknown>((node, segment) => (node as Record<string, unknown> | undefined)?.[segment], messages)

const seed = read('seed/component.json') as { entries: Array<{ entry: { kind_extra?: { anatomy?: { legend?: Array<{ descriptionKey: string, descriptionFallback: string }> } } } }> }
const legendKeys = [...new Set(seed.entries.flatMap(({ entry }) => entry.kind_extra?.anatomy?.legend ?? []).map(item => item.descriptionKey))]

const fr = read('locales/fr.json')
const en = read('locales/en.json')

describe('anatomy legend i18n (#1739)', () => {
    it('reads the keys the seed names', () => {
        expect(legendKeys.length).toBeGreaterThan(600)
    })

    it('every legend key has a French text', () => {
        const missing = legendKeys.filter(key => typeof lookup(fr, key) !== 'string')

        expect(missing).toEqual([])
    })

    it('no legend key is defined in en.json — the DB fallback must stay the source of the English text', () => {
        const masking = legendKeys.filter(key => lookup(en, key) !== undefined)

        expect(masking).toEqual([])
    })

    it('escapes the vue-i18n specials ({ } @ |) the marketing messages compiler would choke on', () => {
        const raw = (text: string) => text.replaceAll(/\{'[{}@|]'\}/g, '')
        const unescaped = legendKeys.filter(key => /[{}@|]/.test(raw(lookup(fr, key) as string)))

        expect(unescaped).toEqual([])
    })
})
