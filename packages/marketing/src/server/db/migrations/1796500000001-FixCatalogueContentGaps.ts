/**
 * FixCatalogueContentGaps — data corrections on the API-Reference store, for databases that already
 * hold the rows (the fixtures carry the same corrections for an EMPTY database):
 *
 *  - #1772: the composable files `textarea-field-rich` and `transform` were renamed; the curated rows kept
 *    their old slug (no `source_file`) and the extraction added an empty twin under the new slug. The
 *    curated row takes the twin's `source_file`, the twin is deleted (children go with it: ON DELETE CASCADE);
 *  - #1816: `slide-group` has no category and no description, so it is not in the index; both are set
 *    (the dangling `parent_slug` is then cleared by the next `docs:sync`, which skips entries with no category);
 *  - #1746: the Snackbar page has no preview; `previewVariants` gets one variant per status.
 *
 * Every statement is conditional on the faulty value: idempotent, and a no-op on a database that is clean.
 * Rollback (`down`): none — the previous values were gaps and duplicates; to go back, re-seed from an earlier commit.
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'
import {
    CATALOGUE_RENAMED_COMPOSABLES,
    CATALOGUE_SLIDE_GROUP_CATEGORY,
    CATALOGUE_SLIDE_GROUP_DESCRIPTION,
    CATALOGUE_SLIDE_GROUP_SLUG,
    CATALOGUE_SNACKBAR_PREVIEW_VARIANTS
} from '../../../consts/db-migrations.const'

export class FixCatalogueContentGaps1796500000001 implements MigrationInterface {
    name = 'FixCatalogueContentGaps1796500000001'

    public async up (q: QueryRunner): Promise<void> {
        const table = DB_TABLES.DOC_ENTRY

        for (const [kept, twin] of CATALOGUE_RENAMED_COMPOSABLES) {
            await q.query(
                `UPDATE ${table} AS c SET source_file = t.source_file
                 FROM ${table} AS t
                 WHERE c.kind = 'composable' AND c.slug = $1 AND (c.source_file IS NULL OR c.source_file = '')
                   AND t.kind = 'composable' AND t.slug = $2 AND t.source_file IS NOT NULL`,
                [kept, twin]
            )
            // Only once the curated row holds the file: never delete a twin that is the sole holder of it.
            await q.query(
                `DELETE FROM ${table} AS t
                 USING ${table} AS c
                 WHERE t.kind = 'composable' AND t.slug = $2 AND c.kind = 'composable' AND c.slug = $1
                   AND c.source_file = t.source_file`,
                [kept, twin]
            )
        }

        await q.query(
            `UPDATE ${table} SET category = $2, description_fallback = $3
             WHERE kind = 'component' AND slug = $1 AND category IS NULL AND description_fallback IS NULL`,
            [CATALOGUE_SLIDE_GROUP_SLUG, CATALOGUE_SLIDE_GROUP_CATEGORY, CATALOGUE_SLIDE_GROUP_DESCRIPTION]
        )

        await q.query(
            `UPDATE ${table} SET kind_extra = COALESCE(kind_extra, '{}'::jsonb) || jsonb_build_object('previewVariants', $1::jsonb)
             WHERE kind = 'component' AND slug = 'snackbar' AND (kind_extra IS NULL OR NOT (kind_extra ? 'previewVariants'))`,
            [JSON.stringify(CATALOGUE_SNACKBAR_PREVIEW_VARIANTS)]
        )
    }

    public async down (): Promise<void> {
        // Data correction: nothing to restore (see the header).
    }
}
