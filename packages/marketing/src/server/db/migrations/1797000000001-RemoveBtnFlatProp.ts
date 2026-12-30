/**
 * RemoveBtnFlatProp — `OrigamBtn.flat` no longer exists (#2063): drops its prop rows, its declaration in
 * `IBtnProps.definition`, and rewrites the FileField anatomy texts that still wrote it, for databases that
 * already hold them (the fixtures carry the result for an EMPTY database).
 *
 * Every statement only touches what still says `flat`: idempotent. `down` restores the anatomy texts; the
 * removed rows and declaration come back with `docs:sync` from a source that has the prop.
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'
import {
    BTN_FLAT_ANATOMY_SLUGS,
    BTN_FLAT_ANATOMY_TEXTS,
    BTN_FLAT_DEFINITION_PATTERN,
    BTN_FLAT_ENTRIES,
    BTN_FLAT_PROP_NAME
} from '../../../consts/db-migrations.const'

export class RemoveBtnFlatProp1797000000001 implements MigrationInterface {
    name = 'RemoveBtnFlatProp1797000000001'

    public async up (q: QueryRunner): Promise<void> {
        for (const { kind, slug } of BTN_FLAT_ENTRIES) {
            await q.query(
                `DELETE FROM ${DB_TABLES.DOC_PROP} WHERE name = $1
                 AND entry_id IN (SELECT id FROM ${DB_TABLES.DOC_ENTRY} WHERE kind = $2 AND slug = $3)`,
                [BTN_FLAT_PROP_NAME, kind, slug]
            )
            await q.query(
                `UPDATE ${DB_TABLES.DOC_ENTRY} SET definition = regexp_replace(definition, $1, '')
                 WHERE kind = $2 AND slug = $3 AND definition ~ $1`,
                [BTN_FLAT_DEFINITION_PATTERN, kind, slug]
            )
        }
        await this.rewriteAnatomy(q, BTN_FLAT_ANATOMY_TEXTS)
    }

    public async down (q: QueryRunner): Promise<void> {
        await this.rewriteAnatomy(q, BTN_FLAT_ANATOMY_TEXTS.map(([before, after]) => [after, before] as const))
    }

    private async rewriteAnatomy (q: QueryRunner, texts: ReadonlyArray<readonly [string, string]>): Promise<void> {
        for (const [from, to] of texts) {
            await q.query(
                `UPDATE ${DB_TABLES.DOC_ENTRY} SET kind_extra = replace(kind_extra::text, $1, $2)::jsonb
                 WHERE kind = 'component' AND slug = ANY($3) AND strpos(kind_extra::text, $1) > 0`,
                [from, to, BTN_FLAT_ANATOMY_SLUGS]
            )
        }
    }
}
