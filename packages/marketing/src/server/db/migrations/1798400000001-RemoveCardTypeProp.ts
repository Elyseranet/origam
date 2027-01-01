/**
 * RemoveCardTypeProp — `OrigamCard.type`, `TCardType` and `CARD_TYPE` no longer exist (#2106): drops the prop rows
 * typed `TCardType`, the declaration in the interface definition, and the two entries of the removed symbol, for
 * databases that already hold them (the fixtures carry the result for an EMPTY database). `doc:sync` would not:
 * the `types` and `enums` families never orphan their entries.
 *
 * Every statement only touches what still names the symbol: idempotent. `down` does nothing: the rows come back
 * with `docs:sync` from a source that has the symbol.
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'
import {
    CARD_TYPE_DEFINITION_PATTERN,
    CARD_TYPE_ENTRY_KINDS,
    CARD_TYPE_ENTRY_SLUG,
    CARD_TYPE_LABEL
} from '../../../consts/db-migrations.const'

export class RemoveCardTypeProp1798400000001 implements MigrationInterface {
    name = 'RemoveCardTypeProp1798400000001'

    public async up (q: QueryRunner): Promise<void> {
        await q.query(`DELETE FROM ${DB_TABLES.DOC_PROP} WHERE type_label = $1`, [CARD_TYPE_LABEL])
        await q.query(
            `UPDATE ${DB_TABLES.DOC_ENTRY} SET definition = regexp_replace(definition, $1, '') WHERE definition ~ $1`,
            [CARD_TYPE_DEFINITION_PATTERN]
        )
        await q.query(
            `DELETE FROM ${DB_TABLES.DOC_RELATION} WHERE to_slug = $1 AND to_kind = ANY($2)`,
            [CARD_TYPE_ENTRY_SLUG, CARD_TYPE_ENTRY_KINDS]
        )
        await q.query(
            `DELETE FROM ${DB_TABLES.DOC_ENTRY} WHERE slug = $1 AND kind = ANY($2)`,
            [CARD_TYPE_ENTRY_SLUG, CARD_TYPE_ENTRY_KINDS]
        )
    }

    public async down (): Promise<void> {}
}
