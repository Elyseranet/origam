/**
 * changelog-timeline.util.spec.ts — frise /changelog groupée par mineure (#1648).
 */
import { describe, expect, it } from 'vitest'

import { CHANGELOG_VERSIONS } from '../../../marketing/src/consts/changelog-versions.const'
import { BREAKING_TEXT_RE } from '../../../marketing/src/consts/changelog-generator.const'
import { CHANGELOG_FILTER } from '../../../marketing/src/enums/changelog.enum'
import type { IChangelogVersion } from '../../../marketing/src/interfaces/changelog.interface'
import { filterChangelogMinors, groupChangelogByMinor } from '../../../marketing/src/utils/changelog-timeline.util'

const entry = (version: string, texts: string[], summary = '1 fix. See the full changelog for detail.'): IChangelogVersion => ({
    version,
    date: '2026-01-01',
    type: version.endsWith('.0') ? 'minor' : 'patch',
    summaryKey: `s.${ version }`,
    summaryFallback: summary,
    breaking: version.endsWith('.0') && BREAKING_TEXT_RE.test(texts.join('\n')),
    highlights: texts.map((text, i) => ({ type: 'changed', textKey: `h.${ version }.${ i }`, textFallback: text }))
})

describe('groupChangelogByMinor', () => {
    const minors = groupChangelogByMinor([
        entry('2.2.2', ['patch b']),
        entry('2.2.1', ['patch a']),
        entry('2.2.0', ['BREAKING : thing', 'second line']),
        entry('2.1.0', ['plain'], 'A written note.')
    ])

    it('une entrée par mineure, ses patchs dessous, du plus récent au plus ancien', () => {
        expect(minors.map(m => m.key)).toEqual(['2.2', '2.1'])
        expect(minors[0].head.version).toBe('2.2.0')
        expect(minors[0].patches.map(p => p.version)).toEqual(['2.2.2', '2.2.1'])
    })

    it('la note est la première ligne tant que personne n\'a rédigé de résumé', () => {
        expect(minors[0].note.fallback).toBe('BREAKING : thing')
        expect(minors[0].details.map(d => d.textFallback)).toEqual(['second line'])
    })

    it('un résumé rédigé devient la note, toutes les lignes restent en détail', () => {
        expect(minors[1].note.fallback).toBe('A written note.')
        expect(minors[1].details).toHaveLength(1)
    })

    it('seule la mineure peut être cassante', () => {
        expect(minors.map(m => m.breaking)).toEqual([true, false])
    })
})

describe('définition partagée d\'une rupture (#1803, #1821)', () => {
    it('« aucune rupture » n\'est pas une rupture', () => {
        expect(BREAKING_TEXT_RE.test('Hotfix, aucune rupture d\'API')).toBe(false)
        expect(BREAKING_TEXT_RE.test('rupture assumée')).toBe(true)
    })

    it('la 2.49.0, dont la rupture n\'est écrite que dans une sous-puce, est cassante ; un correctif jamais', () => {
        const byVersion = new Map(CHANGELOG_VERSIONS.map(v => [v.version, v]))
        expect(byVersion.get('2.49.0')?.breaking).toBe(true)
        expect(CHANGELOG_VERSIONS.filter(v => v.type === 'patch' && v.breaking)).toEqual([])
    })
})

describe('filterChangelogMinors', () => {
    const minors = groupChangelogByMinor(CHANGELOG_VERSIONS)

    it('le filtre « ruptures » ne garde que les mineures cassantes, et il y en a', () => {
        const breaking = filterChangelogMinors(minors, CHANGELOG_FILTER.BREAKING, '')
        expect(breaking.length).toBeGreaterThan(0)
        expect(breaking.length).toBeLessThan(minors.length)
        expect(breaking.every(m => m.breaking)).toBe(true)
    })

    it('la recherche trouve une version par son numéro', () => {
        const found = filterChangelogMinors(minors, CHANGELOG_FILTER.ALL, ' 2.48 ')
        expect(found.map(m => m.key)).toContain('2.48')
    })

    it('chaque version du changelog se retrouve sous exactement une mineure', () => {
        const count = minors.reduce((sum, m) => sum + 1 + m.patches.length, 0)
        expect(count).toBe(CHANGELOG_VERSIONS.length)
    })
})
