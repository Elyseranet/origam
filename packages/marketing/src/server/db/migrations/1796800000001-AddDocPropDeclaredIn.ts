/**
 * AddDocPropDeclaredIn — adds `doc_prop.declared_in` (#1632): the interface that declares each prop, resolved by the
 * TypeScript checker (`Pick`, `Omit` and `extends` chains included), so the reference page can group the inherited
 * props by interface instead of guessing from their names.
 *
 * The column is nullable and starts empty: the re-sync (`docs:sync`) and the fixtures fill it.
 * Rollback (`down`) drops the column; nothing else reads it.
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'

export class AddDocPropDeclaredIn1796800000001 implements MigrationInterface {
    name = 'AddDocPropDeclaredIn1796800000001'

    public async up (q: QueryRunner): Promise<void> {
        await q.query(`ALTER TABLE ${DB_TABLES.DOC_PROP} ADD COLUMN IF NOT EXISTS declared_in text;`)
    }

    public async down (q: QueryRunner): Promise<void> {
        await q.query(`ALTER TABLE ${DB_TABLES.DOC_PROP} DROP COLUMN IF EXISTS declared_in;`)
    }
}
