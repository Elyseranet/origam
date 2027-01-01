/**
 * AddMenuAppendZone — the `append` slot of OrigamMenu is documented (#1687), so the anatomy must say
 * which zone it writes in: the list, like `default`. Conditional on the seeded legend: idempotent,
 * and an edited legend is left alone. Rollback (`down`): removes `append` from that same legend item.
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'

const SET_SLOTS = `UPDATE ${DB_TABLES.DOC_ENTRY} SET kind_extra = jsonb_set(kind_extra, '{anatomy,legend,1,slots}', $2::jsonb)
    WHERE kind = 'component' AND slug = 'menu'
    AND kind_extra #>> '{anatomy,legend,1,cls}' = '.origam-menu__list'
    AND kind_extra #> '{anatomy,legend,1,slots}' = $1::jsonb`

export class AddMenuAppendZone1799100000001 implements MigrationInterface {
    name = 'AddMenuAppendZone1799100000001'

    public async up (q: QueryRunner): Promise<void> {
        await q.query(SET_SLOTS, ['["default"]', '["default","append"]'])
    }

    public async down (q: QueryRunner): Promise<void> {
        await q.query(SET_SLOTS, ['["default","append"]', '["default"]'])
    }
}
