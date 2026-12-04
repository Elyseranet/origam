/**
 * FixAlertDismissableDemo — the « Dismissable » demo of the Alert page set `color: primary`, which
 * paints the text and leaves the status on its default (#1655). It sets `status: info` instead.
 *
 * The WHERE clause matches the component `alert` and the exact faulty value only, so the migration
 * is idempotent and touches nothing else. `down` is the exact inverse, on the same condition.
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'
import { ALERT_DEMO_TITLE_MARKER_AFTER, ALERT_DEMO_TITLE_MARKER_BEFORE } from '../../../consts/db-migrations.const'

export class FixAlertDismissableDemo1786100000001 implements MigrationInterface {
    name = 'FixAlertDismissableDemo1786100000001'

    private async swap (q: QueryRunner, from: string, to: string): Promise<void> {
        await q.manager.createQueryBuilder().update(DB_TABLES.DOC_ENTRY)
            .set({ kind_extra: () => `replace(kind_extra::text, '${from}', '${to}')::jsonb` })
            .where('kind = :kind AND slug = :slug AND kind_extra::text LIKE :marker', { kind: 'component', slug: 'alert', marker: `%${from}%` })
            .execute()
    }

    public async up (q: QueryRunner): Promise<void> {
        await this.swap(q, ALERT_DEMO_TITLE_MARKER_BEFORE, ALERT_DEMO_TITLE_MARKER_AFTER)
    }

    public async down (q: QueryRunner): Promise<void> {
        await this.swap(q, ALERT_DEMO_TITLE_MARKER_AFTER, ALERT_DEMO_TITLE_MARKER_BEFORE)
    }
}
