/**
 * DropDocEntryDocUrl — drops `doc_entry.doc_url` (#1727, lot 1).
 *
 * The column held the link to the VitePress page of an entry. `packages/docs`
 * is deleted, so every value points at a page that no longer exists, and
 * nothing reads the column any more (admin editor field, mappers and seed
 * pipeline were removed in the same change).
 *
 * Rollback (`down`) re-adds the nullable `text` column, as created by
 * `InitDocReference`. The values are NOT restored: they pointed at a deleted
 * site, and the seed fixtures no longer carry them.
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'

export class DropDocEntryDocUrl1796300000001 implements MigrationInterface {
    name = 'DropDocEntryDocUrl1796300000001'

    public async up (q: QueryRunner): Promise<void> {
        await q.query(`ALTER TABLE ${DB_TABLES.DOC_ENTRY} DROP COLUMN IF EXISTS doc_url;`)
    }

    public async down (q: QueryRunner): Promise<void> {
        await q.query(`ALTER TABLE ${DB_TABLES.DOC_ENTRY} ADD COLUMN IF NOT EXISTS doc_url text;`)
    }
}
