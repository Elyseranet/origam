/**
 * AddDocRelationComputed — `doc_relation.computed` marks the `used_by` edges the re-sync computes from the component
 * props (#2125), so it can add and orphan them without ever touching a hand-written one.
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'

export class AddDocRelationComputed1799300000001 implements MigrationInterface {
    name = 'AddDocRelationComputed1799300000001'

    public async up (q: QueryRunner): Promise<void> {
        await q.query(`ALTER TABLE ${DB_TABLES.DOC_RELATION} ADD COLUMN IF NOT EXISTS computed boolean NOT NULL DEFAULT false`)
    }

    /** The computed edges go with the column: without it they could not be told from the hand-written ones. */
    public async down (q: QueryRunner): Promise<void> {
        await q.query(`DELETE FROM ${DB_TABLES.DOC_RELATION} WHERE computed`)
        await q.query(`ALTER TABLE ${DB_TABLES.DOC_RELATION} DROP COLUMN computed`)
    }
}
