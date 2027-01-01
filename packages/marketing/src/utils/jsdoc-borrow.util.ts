/**
 * jsdoc-borrow.util.ts — a reference description filled from the DS JSDoc (#1687).
 *
 * A description is editorial: the re-sync only writes it when it is empty, or
 * when it is a text the re-sync itself borrowed earlier (its fingerprint is in
 * `src/assets/seed/jsdoc-borrowed.json`), so that a corrected JSDoc gets through.
 * Relative imports: also bundled by Nitro through db-upsert.
 */

import { translationSourceHash } from './reference-translation.util'

export const parseBorrowed = (json: string): Set<string> => new Set(json ? JSON.parse(json) as string[] : [])

/** Sorted, one fingerprint per line. Fingerprints are only ever added: a database lagging behind (dev, prod) still holds an older borrowed text. */
export const serializeBorrowed = (borrowed: ReadonlySet<string>): string => `${JSON.stringify([...borrowed].sort(), null, 2)}\n`

/** The columns to write so that `row` carries `jsdoc`; empty when the row must be left as is. */
export function borrowDescription (
    row: { description_fallback?: string | null, edited_by_user?: boolean },
    jsdoc: string | undefined,
    borrowed: Set<string> | undefined,
): { description_fallback?: string } {
    const current = row.description_fallback?.trim() ? row.description_fallback : ''
    if (!borrowed || !jsdoc || current === jsdoc || row.edited_by_user) return {}
    // shortcut: a hand-written text identical to the character to an older JSDoc counts as borrowed.
    if (current && !borrowed.has(translationSourceHash(current))) return {}

    borrowed.add(translationSourceHash(jsdoc))
    return { description_fallback: jsdoc }
}
