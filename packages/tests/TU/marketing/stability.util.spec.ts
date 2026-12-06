import { describe, expect, it } from 'vitest'
import type { IChangelogVersion } from '../../../marketing/src/interfaces/changelog.interface'
import { currentChangelogVersion, splitVersion, stabilityTimeline } from '../../../marketing/src/utils/stability.util'

const entry = (version: string, type: IChangelogVersion['type'], text = 'note'): IChangelogVersion => ({
    version,
    date: '2026-01-01',
    type,
    summaryKey: 's',
    summaryFallback: 's',
    breaking: type === 'minor' && /BREAKING|rupture/i.test(text),
    highlights: [{ type: 'changed', textKey: 'k', textFallback: text }]
})

const VERSIONS = [
    entry('2.3.2', 'patch'),
    entry('2.3.1', 'patch'),
    entry('2.3.0', 'minor', 'BREAKING : bouton'),
    entry('2.2.1', 'patch'),
    entry('2.2.0', 'minor', 'rupture assumée'),
    entry('2.1.0', 'minor', 'ajout')
]

describe('stability.util', () => {
    it('currentChangelogVersion ignore « unreleased »', () => {
        expect(currentChangelogVersion([entry('Unreleased', 'unreleased'), ...VERSIONS])?.version).toBe('2.3.2')
    })

    it('splitVersion rend les trois parties, null sinon', () => {
        expect(splitVersion('2.48.12')).toEqual({ major: '2', minor: '48', patch: '12' })
        expect(splitVersion('2.48')).toBeNull()
    })

    it('stabilityTimeline : dernières mineures, correctifs de la ligne, rupture détectée', () => {
        const timeline = stabilityTimeline(VERSIONS, 2)
        expect(timeline.map(minor => minor.line)).toEqual(['2.3', '2.2'])
        expect(timeline.map(minor => minor.patchCount)).toEqual([2, 1])
        expect(timeline.map(minor => minor.breaking)).toEqual([true, true])
        expect(stabilityTimeline(VERSIONS, 3)[2]!.breaking).toBe(false)
    })
})
