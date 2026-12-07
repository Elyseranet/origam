/**
 * MergeStateFlagCatalogue — `useActive` and `useHover` were merged into `useStateFlag` (#1772):
 *
 *  - the curated description, parameters, returns, examples and relations move onto `use-state-flag`,
 *    adapted to its real API (each statement only fills what is still empty);
 *  - `use-active` and `use-hover` are hidden with `orphaned_at` (the row and its prose stay);
 *  - every relation that named them (`used_by` of the Active / Hover interfaces, the `related` edges of
 *    other composables) is re-pointed at `use-state-flag`; a re-pointed edge whose twin already exists on the
 *    same entry is orphaned instead, so the unique edge index is never hit;
 *  - `use-password-strength` gets the `source_file` of `passwordStrength.composable.ts` (the extractor now
 *    reads a composable file that exports no `use…`).
 *
 * The fixtures carry the same state for an EMPTY database.
 *
 * Rollback (`down`): the two hidden pages are shown again. The re-pointed relations and the content ported onto
 * `use-state-flag` are NOT reverted: the old targets cannot be told apart once merged, and the ported content is
 * valid for `useStateFlag` on its own. To get the old catalogue back exactly, re-seed from the commit before this one.
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'
import {
    PASSWORD_STRENGTH_SLUG,
    PASSWORD_STRENGTH_SOURCE_FILE,
    STATE_FLAG_DESCRIPTION,
    STATE_FLAG_EXAMPLES,
    STATE_FLAG_KIND_EXTRA,
    STATE_FLAG_MERGED_SLUGS,
    STATE_FLAG_NAME,
    STATE_FLAG_PARAM_DESCRIPTIONS,
    STATE_FLAG_RELATED_SLUGS,
    STATE_FLAG_RETURNS,
    STATE_FLAG_SLUG
} from '../../../consts/db-migrations.const'

export class MergeStateFlagCatalogue1796700000001 implements MigrationInterface {
    name = 'MergeStateFlagCatalogue1796700000001'

    public async up (q: QueryRunner): Promise<void> {
        const entry = DB_TABLES.DOC_ENTRY
        const relation = DB_TABLES.DOC_RELATION
        const target = `(SELECT id FROM ${entry} WHERE kind = 'composable' AND slug = $1)`
        // INSERT … SELECT FROM the entry: no row on an empty database (CI migrates before seeding), never a NULL entry_id.
        const owner = `e.kind = 'composable' AND e.slug = $1`

        // 1. Port the content onto use-state-flag, only where it is still empty.
        await q.query(
            `UPDATE ${entry} SET description_key = '', description_fallback = $2, kind_extra = $3::jsonb
             WHERE kind = 'composable' AND slug = $1 AND description_fallback IS NULL`,
            [STATE_FLAG_SLUG, STATE_FLAG_DESCRIPTION, JSON.stringify(STATE_FLAG_KIND_EXTRA)]
        )
        for (const [name, description] of Object.entries(STATE_FLAG_PARAM_DESCRIPTIONS)) {
            await q.query(
                `UPDATE ${DB_TABLES.DOC_PARAM} SET description_key = '', description_fallback = $3
                 WHERE entry_id = ${target} AND name = $2 AND description_fallback IS NULL`,
                [STATE_FLAG_SLUG, name, description]
            )
        }
        for (const [position, ret] of STATE_FLAG_RETURNS.entries()) {
            await q.query(
                `INSERT INTO ${DB_TABLES.DOC_RETURN} (entry_id, name, type, description_key, description_fallback, position)
                 SELECT e.id, $2::text, $3::text, '', $4::text, $5::int FROM ${entry} AS e
                 WHERE ${owner} AND NOT EXISTS (SELECT 1 FROM ${DB_TABLES.DOC_RETURN} WHERE entry_id = e.id AND name = $2)`,
                [STATE_FLAG_SLUG, ret.name, ret.type, ret.description, position]
            )
        }
        for (const [position, example] of STATE_FLAG_EXAMPLES.entries()) {
            await q.query(
                `INSERT INTO ${DB_TABLES.DOC_EXAMPLE} (entry_id, title_key, title_fallback, code, lang, position)
                 SELECT e.id, '', $2::text, $3::text, $4::text, $5::int FROM ${entry} AS e
                 WHERE ${owner} AND NOT EXISTS (SELECT 1 FROM ${DB_TABLES.DOC_EXAMPLE} WHERE entry_id = e.id AND position = $5::int)`,
                [STATE_FLAG_SLUG, example.title, example.code, example.lang, position]
            )
        }
        for (const [position, slug] of STATE_FLAG_RELATED_SLUGS.entries()) {
            await q.query(
                `INSERT INTO ${relation} (entry_id, rel_type, to_kind, to_slug, position)
                 SELECT e.id, 'related', 'composable', $2::text, $3::int FROM ${entry} AS e
                 WHERE ${owner} AND NOT EXISTS (SELECT 1 FROM ${relation}
                                   WHERE entry_id = e.id AND rel_type = 'related' AND to_kind = 'composable' AND to_slug = $2)`,
                [STATE_FLAG_SLUG, slug, position]
            )
        }

        // 2. Hide the two merged pages.
        await q.query(
            `UPDATE ${entry} SET orphaned_at = now()
             WHERE kind = 'composable' AND slug = ANY($1) AND orphaned_at IS NULL`,
            [STATE_FLAG_MERGED_SLUGS]
        )

        // 3. Re-point the relations that named them, one slug at a time (use-active first, then use-hover).
        //    Edges owned by the hidden pages themselves are left alone.
        for (const merged of STATE_FLAG_MERGED_SLUGS) {
            const params = [merged, STATE_FLAG_SLUG, STATE_FLAG_MERGED_SLUGS, STATE_FLAG_NAME]
            const live = `r.to_kind = 'composable' AND r.to_slug = $1 AND r.orphaned_at IS NULL
                AND r.entry_id NOT IN (SELECT id FROM ${entry} WHERE kind = 'composable' AND slug = ANY($3))`
            // An edge whose twin already points at use-state-flag would collide on the unique index: orphan it.
            await q.query(
                `UPDATE ${relation} AS r SET orphaned_at = now()
                 WHERE ${live}
                   AND EXISTS (SELECT 1 FROM ${relation} AS t
                               WHERE t.id <> r.id AND t.to_slug = $2 AND t.orphaned_at IS NULL
                                 AND t.entry_id = r.entry_id AND t.rel_type = r.rel_type AND t.to_kind = r.to_kind
                                 AND t.to_name IS NOT DISTINCT FROM (CASE WHEN r.to_name IS NULL THEN NULL ELSE $4 END)
                                 AND t.prop_name IS NOT DISTINCT FROM r.prop_name)`,
                params
            )
            await q.query(
                `UPDATE ${relation} AS r SET to_slug = $2, to_name = CASE WHEN r.to_name IS NULL THEN NULL ELSE $4 END
                 WHERE ${live}`,
                params
            )
        }

        // 4. use-password-strength: the file the extractor now recognises.
        await q.query(
            `UPDATE ${entry} SET source_file = $2
             WHERE kind = 'composable' AND slug = $1 AND (source_file IS NULL OR source_file = '')`,
            [PASSWORD_STRENGTH_SLUG, PASSWORD_STRENGTH_SOURCE_FILE]
        )
    }

    public async down (q: QueryRunner): Promise<void> {
        // Partial rollback, documented in the header: the two pages are shown again.
        await q.query(
            `UPDATE ${DB_TABLES.DOC_ENTRY} SET orphaned_at = NULL WHERE kind = 'composable' AND slug = ANY($1)`,
            [STATE_FLAG_MERGED_SLUGS]
        )
    }
}
