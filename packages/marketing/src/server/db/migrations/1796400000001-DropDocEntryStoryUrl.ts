/**
 * DropDocEntryStoryUrl — drops `doc_entry.story_url` (#1727, lot 4).
 *
 * The column held the link to the Histoire story of an entry. `packages/stories`
 * is deleted, so every value points at a page that no longer exists, and
 * nothing reads the column any more (admin editor field, mappers, entity and
 * seed pipeline were removed in the same change).
 *
 * Rollback (`down`) re-adds the nullable `text` column, as created by
 * `InitDocReference`. The values are NOT restored: they pointed at a deleted
 * site, and the seed fixtures no longer carry them.
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'

export class DropDocEntryStoryUrl1796400000001 implements MigrationInterface {
    name = 'DropDocEntryStoryUrl1796400000001'

    public async up (q: QueryRunner): Promise<void> {
        await q.query(`ALTER TABLE ${DB_TABLES.DOC_ENTRY} DROP COLUMN IF EXISTS story_url;`)
    }

    public async down (q: QueryRunner): Promise<void> {
        await q.query(`ALTER TABLE ${DB_TABLES.DOC_ENTRY} ADD COLUMN IF NOT EXISTS story_url text;`)
    }
}
