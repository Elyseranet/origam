/**
 * AddDocExampleOrphanedAt (#2082) — `doc_example.orphaned_at` : un exemple retiré des seeds est masqué, pas supprimé.
 * `down` retire la colonne (les exemples masqués redeviennent visibles).
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'

export class AddDocExampleOrphanedAt1798300000001 implements MigrationInterface {
    name = 'AddDocExampleOrphanedAt1798300000001'

    public async up (q: QueryRunner): Promise<void> {
        await q.query(`ALTER TABLE ${DB_TABLES.DOC_EXAMPLE} ADD COLUMN IF NOT EXISTS orphaned_at timestamptz;`)
    }

    public async down (q: QueryRunner): Promise<void> {
        await q.query(`ALTER TABLE ${DB_TABLES.DOC_EXAMPLE} DROP COLUMN IF EXISTS orphaned_at;`)
    }
}
