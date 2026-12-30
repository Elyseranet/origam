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
import { applyReferenceTranslations, referenceTranslationSlots } from './reference-translation.util'

/** Translates the descriptions of `docs` (entries, full docs or cards of `kind`) in place. */
export async function localizeReference<T> (db: DataSource, kind: string, docs: T[], locale: TLocaleCode): Promise<T[]> {
    if (locale === DEFAULT_LOCALE) return docs

    const slots = docs.flatMap(doc => referenceTranslationSlots(kind, doc))
    if (slots.length === 0) return docs

    const found = await db.getRepository(DocTranslation).find({
        where: { locale, key: In([...new Set(slots.map(s => s.key))]) },
    })
    applyReferenceTranslations(slots, new Map(found.map(t => [t.key, t.value])))

    return docs
}

/** Upserts a `{ key: value }` seed. A row edited by hand (`edited_by_user`) is left as is. Returns the rows written. */
export async function seedDocTranslations (db: DataSource, locale: string, entries: Record<string, string>): Promise<number> {
    const keys = Object.keys(entries)
    const written = await db.query(
        `INSERT INTO ${DB_TABLES.DOC_TRANSLATION} AS t (key, locale, value)
         SELECT s.key, $1, s.value FROM unnest($2::text[], $3::text[]) AS s(key, value)
         ON CONFLICT (key, locale) DO UPDATE SET value = excluded.value
         WHERE t.edited_by_user = false AND t.value IS DISTINCT FROM excluded.value
         RETURNING 1`,
        [locale, keys, keys.map(key => entries[key])],
    )
    return written.length
}
