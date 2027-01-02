/**
 * AddAnatomyZonesLot3 — more anatomy schemas point each slot at the element where it renders (#1738), for databases
 * that already hold the rows (the fixtures carry them for an EMPTY one).
 *
 * Conditional on the replaced schema (md5): idempotent, and a schema rewritten by hand is left alone.
 * Rollback (`down`): none — to go back, re-seed from an earlier commit.
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'
import { ANATOMY_ZONES_LOT3 } from '../../../consts/db-migrations-anatomy.const'

export class AddAnatomyZonesLot31799200000003 implements MigrationInterface {
    name = 'AddAnatomyZonesLot31799200000003'

    public async up (q: QueryRunner): Promise<void> {
        for (const [slug, oldSvgMd5, patch] of ANATOMY_ZONES_LOT3) {
            await q.query(
                `UPDATE ${DB_TABLES.DOC_ENTRY} SET kind_extra = jsonb_set(kind_extra, '{anatomy}', (kind_extra->'anatomy') || $3::jsonb)
                 WHERE kind = 'component' AND slug = $1 AND md5(kind_extra->'anatomy'->>'svg') = $2`,
                [slug, oldSvgMd5, JSON.stringify(patch)]
            )
        }
    }

    public async down (): Promise<void> {}
}
