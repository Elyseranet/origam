/**
 * FixAnatomyOverlaps — anatomy schemas whose markers or labels covered a text, or each other (#1738), for databases
 * that already hold the rows (the fixtures carry them for an EMPTY one).
 *
 * Conditional on the replaced schema (md5 before or after the zone lots): idempotent, and a schema rewritten by hand
 * is left alone.
 * Rollback (`down`): none — to go back, re-seed from an earlier commit.
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'
import { ANATOMY_OVERLAP_FIXES } from '../../../consts/db-migrations-anatomy.const'

export class FixAnatomyOverlaps1799400000001 implements MigrationInterface {
    name = 'FixAnatomyOverlaps1799400000001'

    public async up (q: QueryRunner): Promise<void> {
        for (const [slug, oldSvgMd5s, patch] of ANATOMY_OVERLAP_FIXES) {
            await q.query(
                `UPDATE ${DB_TABLES.DOC_ENTRY} SET kind_extra = jsonb_set(kind_extra, '{anatomy}', (kind_extra->'anatomy') || $2::jsonb)
                 WHERE kind = 'component' AND slug = $1 AND md5(kind_extra->'anatomy'->>'svg') IN ($3, $4)`,
                [slug, JSON.stringify(patch), ...oldSvgMd5s]
            )
        }
    }

    public async down (): Promise<void> {}
}
