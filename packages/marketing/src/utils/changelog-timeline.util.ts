import type { IChangelogMinor, IChangelogVersion } from '~/interfaces/changelog.interface'
import { CHANGELOG_BREAKING_RE, CHANGELOG_GENERATED_SUMMARY_RE } from '~/consts/changelog.const'
import { CHANGELOG_FILTER } from '~/enums/changelog.enum'

const minorKey = (version: string): string => version.split('.').slice(0, 2).join('.')

const patchNumber = (version: string): number => Number(version.split('.')[2] ?? 0)

/** A release breaks when one of its own highlights says so : a patch never does (#1648, /stability). */
export function isBreakingRelease (entry: IChangelogVersion): boolean {
    return entry.highlights.some(h => CHANGELOG_BREAKING_RE.test(h.textFallback))
}

function describeMinor (key: string, head: IChangelogVersion, patches: IChangelogVersion[]): IChangelogMinor {
    const written = !CHANGELOG_GENERATED_SUMMARY_RE.test(head.summaryFallback)
    const breaking = isBreakingRelease(head)
    const first = (breaking && head.highlights.find(h => CHANGELOG_BREAKING_RE.test(h.textFallback))) || head.highlights[0]
    const useSummary = written || !first

    return {
        key,
        head,
        patches,
        breaking,
        note: useSummary
            ? { key: head.summaryKey, fallback: head.summaryFallback }
            : { key: first.textKey, fallback: first.textFallback },
        details: useSummary ? head.highlights : head.highlights.filter(h => h !== first)
    }
}

/** One entry per minor, newest first (the input order), its patches counted under it. */
export function groupChangelogByMinor (versions: IChangelogVersion[]): IChangelogMinor[] {
    const groups = new Map<string, IChangelogVersion[]>()
    for (const entry of versions) {
        const key = minorKey(entry.version)
        groups.set(key, [...(groups.get(key) ?? []), entry])
    }

    return [...groups].map(([key, entries]) => {
        const sorted = [...entries].sort((a, b) => patchNumber(a.version) - patchNumber(b.version))
        const [head, ...patches] = sorted
        return describeMinor(key, head, patches.reverse())
    })
}

export function filterChangelogMinors (minors: IChangelogMinor[], filter: CHANGELOG_FILTER, query: string): IChangelogMinor[] {
    const needle = query.trim().toLowerCase()
    return minors.filter((minor) => {
        if (filter === CHANGELOG_FILTER.BREAKING && !minor.breaking) return false
        if (!needle) return true
        return [minor.key, minor.head.version, minor.note.fallback, ...minor.head.highlights.map(h => h.textFallback)]
            .some(text => text.toLowerCase().includes(needle))
    })
}
