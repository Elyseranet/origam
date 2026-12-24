/**
 * AddOverlayWasTopAtExposed — lists `wasTopAt` (#2053, exposed by `OrigamOverlay`, read by `OrigamDialog`) in the
 * overlay row's `exposed`, for databases that already hold it (the fixtures carry it for an EMPTY database).
 *
 * Conditional on the member being absent: idempotent. `down` removes it.
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'
import { OVERLAY_WAS_TOP_AT_EXPOSED } from '../../../consts/db-migrations.const'

export class AddOverlayWasTopAtExposed1796900000001 implements MigrationInterface {
    name = 'AddOverlayWasTopAtExposed1796900000001'

    public async up (q: QueryRunner): Promise<void> {
        await q.query(
            `UPDATE ${DB_TABLES.DOC_ENTRY} SET kind_extra = jsonb_set(COALESCE(kind_extra, '{}'::jsonb), '{exposed}',
                COALESCE(kind_extra->'exposed', '[]'::jsonb) || jsonb_build_array($1::jsonb))
             WHERE kind = 'component' AND slug = 'overlay'
               AND NOT (COALESCE(kind_extra->'exposed', '[]'::jsonb) @> jsonb_build_array(jsonb_build_object('name', $2::text)))`,
            [JSON.stringify(OVERLAY_WAS_TOP_AT_EXPOSED), OVERLAY_WAS_TOP_AT_EXPOSED.name]
        )
    }

    public async down (q: QueryRunner): Promise<void> {
        await q.query(
            `UPDATE ${DB_TABLES.DOC_ENTRY} SET kind_extra = jsonb_set(kind_extra, '{exposed}',
                (SELECT COALESCE(jsonb_agg(e), '[]'::jsonb) FROM jsonb_array_elements(kind_extra->'exposed') AS e
                 WHERE e->>'name' <> $1))
             WHERE kind = 'component' AND slug = 'overlay' AND jsonb_typeof(kind_extra->'exposed') = 'array'`,
            [OVERLAY_WAS_TOP_AT_EXPOSED.name]
        )
    }
}
