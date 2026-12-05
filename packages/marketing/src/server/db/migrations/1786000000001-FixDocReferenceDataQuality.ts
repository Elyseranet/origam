/**
 * FixDocReferenceDataQuality — data corrections on the API-Reference store, for databases that
 * already hold the rows. The fixtures (src/assets/seed) carry the same corrections for an EMPTY
 * database; this migration reaches the populated ones, where the boot-time sync cannot:
 *
 *  - `btn` is `edited_by_user` (locked) and still holds the placeholder « test camel » + the
 *    story URL `https://example.com` typed in the admin (#1699): a locked row is never refreshed
 *    from the fixtures;
 *  - the composable sync never deletes (`orphanEntries: false`), so the `use-use-*` twins the old
 *    extractor produced (#1694) would stay for ever;
 *  - the legacy « Surface » category is folded into « Overlay & Surface » (#1699);
 *  - `chart-*` components with no category go to Data Visualization (#1762);
 *  - the Badge examples set `color` (text) where they mean `bg-color` (fill) (#1746).
 *
 * Every statement is conditional on the faulty value, so the migration is idempotent and a no-op
 * on a database that is already clean.
 *
 * Rollback (`down`): none. The previous values were placeholders or duplicates; to go back, re-seed
 * from the fixtures of an earlier commit.
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'
import {
    DATA_QUALITY_BADGE_BG_COLOR_REPLACEMENT,
    DATA_QUALITY_BADGE_COLOR_REGEX,
    DATA_QUALITY_BTN_DESCRIPTION,
    DATA_QUALITY_BTN_STORY_URL,
    DATA_QUALITY_CHART_CATEGORY,
    DATA_QUALITY_CHART_SLUG_PATTERN,
    DATA_QUALITY_DOUBLE_PREFIX_PATTERN,
    DATA_QUALITY_MERGED_CATEGORY,
    DATA_QUALITY_PLACEHOLDER_BTN_DESCRIPTION,
    DATA_QUALITY_PLACEHOLDER_STORY_URL,
    DATA_QUALITY_RETIRED_CATEGORY
} from '../../../consts/db-migrations.const'

export class FixDocReferenceDataQuality1786000000001 implements MigrationInterface {
    name = 'FixDocReferenceDataQuality1786000000001'

    public async up (q: QueryRunner): Promise<void> {
        const entries = () => q.manager.createQueryBuilder().update(DB_TABLES.DOC_ENTRY)

        await entries()
            .set({ description_fallback: DATA_QUALITY_BTN_DESCRIPTION })
            .where('kind = :kind AND slug = :slug AND description_fallback = :placeholder', { kind: 'component', slug: 'btn', placeholder: DATA_QUALITY_PLACEHOLDER_BTN_DESCRIPTION })
            .execute()

        // Raw SQL: `story_url` is dropped by DropDocEntryStoryUrl1796400000001 (#1727), so the column is no
        // longer on the DocEntry entity, and the query builder refuses a property it cannot find.
        await q.query(
            `UPDATE ${DB_TABLES.DOC_ENTRY} SET story_url = $1 WHERE kind = $2 AND slug = $3 AND story_url = $4`,
            [DATA_QUALITY_BTN_STORY_URL, 'component', 'btn', DATA_QUALITY_PLACEHOLDER_STORY_URL]
        )

        await entries()
            .set({ category: DATA_QUALITY_MERGED_CATEGORY })
            .where('category = :retired', { retired: DATA_QUALITY_RETIRED_CATEGORY })
            .execute()

        await q.manager.createQueryBuilder().delete().from(DB_TABLES.DOC_CATEGORY)
            .where('key = :retired', { retired: DATA_QUALITY_RETIRED_CATEGORY })
            .execute()

        await entries()
            .set({ category: DATA_QUALITY_CHART_CATEGORY })
            .where('kind = :kind AND slug LIKE :pattern AND category IS NULL', { kind: 'component', pattern: DATA_QUALITY_CHART_SLUG_PATTERN })
            .execute()

        // Children (params, returns, examples…) go with the row: ON DELETE CASCADE.
        await q.manager.createQueryBuilder().delete().from(DB_TABLES.DOC_ENTRY)
            .where('kind = :kind AND slug LIKE :pattern', { kind: 'composable', pattern: DATA_QUALITY_DOUBLE_PREFIX_PATTERN })
            .execute()

        await q.manager.createQueryBuilder().update(DB_TABLES.DOC_EXAMPLE)
            .set({ code: () => `regexp_replace(code, '${DATA_QUALITY_BADGE_COLOR_REGEX}', '${DATA_QUALITY_BADGE_BG_COLOR_REPLACEMENT}', 'g')` })
            .where(`entry_id IN (SELECT id FROM ${DB_TABLES.DOC_ENTRY} WHERE kind = :kind AND slug = :slug) AND code ~ :regex`, { kind: 'component', slug: 'badge', regex: DATA_QUALITY_BADGE_COLOR_REGEX })
            .execute()
    }

    public async down (): Promise<void> {
        // Data correction: nothing to restore (see the header).
    }
}
