/**
 * reference-seed-slots.util.ts — every translatable text of the versioned seed
 * fixtures (`src/assets/seed/<kind>.json`), as the reference API would list it
 * (#325). Used by the translation report, without a database.
 */

import { KIND_NAMESPACE } from '../consts/key-convention.const.ts'
import * as mappers from './reference-mappers.util.ts'
import { referenceTranslationSlots } from './reference-translation.util.ts'

/** `readFixture(kind)` returns the parsed `<kind>.json`. */
export function seedTranslationTexts (readFixture: (kind: string) => any): Array<{ key: string, english: string }> {
    const fixtures = Object.keys(KIND_NAMESPACE).map(kind => [kind, readFixture(kind).entries as any[]] as const)
    const bySlug = (kind: string) => new Map(fixtures.find(([k]) => k === kind)![1].map(f => [f.entry.slug, f.entry]))
    const descriptionsBySlug = bySlug('component')

    return fixtures.flatMap(([kind, entries]) => {
        const mapDoc = (mappers as any)[`map${kind[0]!.toUpperCase()}${kind.slice(1)}Doc`]
        return entries.flatMap((f) => {
            const doc = mapDoc(f.entry, { ...f, args: f.directiveArgs, modifiers: f.directiveModifiers, relations: f.relations ?? [], descriptionsBySlug })
            return referenceTranslationSlots(kind, doc).map(({ key, target, field }) => ({ key, english: target[field] as string }))
        })
    })
}
