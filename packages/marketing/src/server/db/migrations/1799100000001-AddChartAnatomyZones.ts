/**
 * AddChartAnatomyZones — the anatomy schemas of eight charts gain the zones of `#title`, `#empty` and
 * `#legend-item` (#1738), for databases that already hold the rows (the fixtures carry them for an EMPTY one).
 *
 * Conditional on the replaced schema (md5): idempotent, and a schema rewritten by hand is left alone.
 * Rollback (`down`): none — to go back, re-seed from an earlier commit.
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'
import { ANATOMY_ZONES_CHARTS } from '../../../consts/db-migrations-anatomy.const'

export class AddChartAnatomyZones1799100000001 implements MigrationInterface {
    name = 'AddChartAnatomyZones1799100000001'

    public async up (q: QueryRunner): Promise<void> {
        for (const [slug, oldSvgMd5, patch] of ANATOMY_ZONES_CHARTS) {
            await q.query(
                `UPDATE ${DB_TABLES.DOC_ENTRY} SET kind_extra = jsonb_set(kind_extra, '{anatomy}', (kind_extra->'anatomy') || $3::jsonb)
                 WHERE kind = 'component' AND slug = $1 AND md5(kind_extra->'anatomy'->>'svg') = $2`,
                [slug, oldSvgMd5, JSON.stringify(patch)]
            )
        }
    }

    public async down (): Promise<void> {}
}
