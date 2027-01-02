/*********************************************************
 * Subsequence matcher
 *
 * @description
 * A command matches when every character of the query appears in order in its
 * label, keywords and description. The score rewards consecutive characters
 * and a match early in the label; ties keep the registration order.
 *
 * @description
 * Written by hand because the list is short, which avoids a dependency.
 ********************************************************/

import type { IFuzzyMatchResult } from '../../interfaces/CommandPalette/command.interface'

export type { IFuzzyMatchResult } from '../../interfaces/CommandPalette/command.interface'

const SCORE_CONSECUTIVE = 4
const SCORE_FIRST_LABEL_POS = 30
const SCORE_LABEL_PREFIX = 50

const lower = (value: string): string => value.toLowerCase()

/*********************************************************
 * isSubsequence
 *
 * @description
 * ⛔ Both strings must already be lowercase.
 ********************************************************/
const isSubsequence = (query: string, haystack: string): boolean => {
    if (query.length === 0) return true
    if (haystack.length === 0) return false

    let qi = 0

    for (let hi = 0; hi < haystack.length; hi++) {
        if (haystack.charAt(hi) === query.charAt(qi)) {
            qi += 1

            if (qi === query.length) return true
        }
    }

    return false
}

const longestConsecutiveRun = (query: string, haystack: string): number => {
    let qi = 0
    let consecutive = 0
    let bestConsecutive = 0
    let lastMatchIdx = -1

    for (let hi = 0; hi < haystack.length; hi++) {
        if (haystack.charAt(hi) === query.charAt(qi)) {
            if (hi === lastMatchIdx + 1) {
                consecutive += 1
            } else {
                consecutive = 1
            }

            if (consecutive > bestConsecutive) bestConsecutive = consecutive

            lastMatchIdx = hi
            qi += 1

            if (qi === query.length) break
        }
    }

    return bestConsecutive
}

const labelBonus = (query: string, label: string): number => {
    const firstLabelHit = label.indexOf(query.charAt(0))

    if (firstLabelHit === -1) return 0

    let bonus = Math.max(0, SCORE_FIRST_LABEL_POS - firstLabelHit)

    if (label.startsWith(query)) {
        bonus += SCORE_LABEL_PREFIX
    }

    return bonus
}

const scoreOne = (query: string, label: string, haystack: string): number => {
    if (query.length === 0) return 0

    return longestConsecutiveRun(query, haystack) * SCORE_CONSECUTIVE + labelBonus(query, label)
}

/**
 * Filter `items` to those whose composite haystack contains the
 * query as a subsequence, and rank them by score (descending).
 *
 * - When `query` is empty, returns every item with `score=0` in the
 *   input order (stable). The caller is expected to handle grouping
 *   on top of this.
 * - The comparator is `(b.score - a.score)`; equal scores fall back
 *   to the original index so order is deterministic.
 */
export function fuzzyMatch<T> (
    items: ReadonlyArray<T>,
    query: string,
    getHaystack: (item: T) => { label: string, haystack: string }
): Array<IFuzzyMatchResult<T>> {
    const q = lower(query.trim())

    if (q.length === 0) {
        return items.map((item) => ({ item, score: 0 }))
    }

    const matched: Array<IFuzzyMatchResult<T> & { idx: number }> = []

    for (let i = 0; i < items.length; i++) {
        const { label, haystack } = getHaystack(items[i])
        const lcLabel = lower(label)
        const lcHaystack = lower(haystack)

        if (!isSubsequence(q, lcHaystack)) continue

        const score = scoreOne(q, lcLabel, lcHaystack)
        matched.push({ item: items[i], score, idx: i })
    }

    matched.sort((a, b) => (b.score - a.score) || (a.idx - b.idx))

    return matched.map(({ item, score }) => ({ item, score }))
}
