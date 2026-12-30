/**
 * doc-translation.util.ts — database side of the reference translations (#325):
 * one grouped read per request, one idempotent upsert of the versioned seed.
 */

import { In } from 'typeorm'
import type { DataSource } from 'typeorm'

import { DocTranslation } from '../server/db/entities'
import { DB_TABLES } from '../consts/db.const'
import { DEFAULT_LOCALE } from '../consts/reference-locale.const'
import type { TLocaleCode } from '../types/i18n.type'
import type { IReferenceTranslation } from '../interfaces/reference-translation.interface'
import { applyReferenceTranslations, referenceTranslationSlots, sharedTranslationKey } from './reference-translation.util'

/** Translates the texts of `docs` (entries, full docs or cards of `kind`) in place. */
export async function localizeReference<T> (db: DataSource, kind: string, docs: T[], locale: TLocaleCode): Promise<T[]> {
    if (locale === DEFAULT_LOCALE) return docs

    const slots = docs.flatMap(doc => referenceTranslationSlots(kind, doc))
    if (slots.length === 0) return docs

    const found = await db.getRepository(DocTranslation).find({
        where: { locale, key: In([...new Set(slots.flatMap(s => [s.key, sharedTranslationKey(s.key, s.target[s.field])]))]) },
    })
    applyReferenceTranslations(slots, new Map(found.map(t => [t.key, { value: t.value, sourceHash: t.source_hash }])))

    return docs
}

/** Upserts a `{ key: { value, sourceHash } }` seed. A row edited by hand (`edited_by_user`) is left as is. Returns the rows written. */
export async function seedDocTranslations (db: DataSource, locale: string, entries: Record<string, IReferenceTranslation>): Promise<number> {
    const keys = Object.keys(entries)
    const written = await db.query(
        `INSERT INTO ${DB_TABLES.DOC_TRANSLATION} AS t (key, locale, value, source_hash)
         SELECT s.key, $1, s.value, s.source_hash FROM unnest($2::text[], $3::text[], $4::text[]) AS s(key, value, source_hash)
         ON CONFLICT (key, locale) DO UPDATE SET value = excluded.value, source_hash = excluded.source_hash
         WHERE t.edited_by_user = false AND (t.value, t.source_hash) IS DISTINCT FROM (excluded.value, excluded.source_hash)
         RETURNING 1`,
        [locale, keys, keys.map(key => entries[key]!.value), keys.map(key => entries[key]!.sourceHash)],
    )
    return written.length
}
