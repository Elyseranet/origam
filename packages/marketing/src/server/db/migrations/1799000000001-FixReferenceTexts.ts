/**
 * FixReferenceTexts — false or test texts of the API reference (#1687), what `bgColor` / `active`
 * do on a button (#2096) and the icon defaults (#2098), for databases that already hold the rows (the fixtures carry the same
 * texts for an EMPTY database). The re-sync never overwrites these curated columns, and some rows
 * are edited by hand, so the boot fixtures would skip them.
 *
 * Every statement is conditional on the faulty text: idempotent, and it leaves a rewritten row alone.
 * Rollback (`down`): none — the previous texts were wrong; to go back, re-seed from an earlier commit.
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'
import {
    REFERENCE_ICON_DEFAULT_FIXES,
    REFERENCE_TEXT_DENSITY_EXAMPLE,
    REFERENCE_TEXT_DENSITY_VALUE,
    REFERENCE_TEXT_ENTRY_FIXES,
    REFERENCE_TEXT_EXTRA_FIXES,
    REFERENCE_TEXT_PROP_FIXES
} from '../../../consts/db-migrations.const'

export class FixReferenceTexts1799000000001 implements MigrationInterface {
    name = 'FixReferenceTexts1799000000001'

    public async up (q: QueryRunner): Promise<void> {
        const entry = DB_TABLES.DOC_ENTRY

        for (const [kind, slug, old, next] of REFERENCE_TEXT_ENTRY_FIXES) {
            await q.query(
                `UPDATE ${entry} SET description_fallback = $4 WHERE kind = $1 AND slug = $2 AND description_fallback = $3`,
                [kind, slug, old, next]
            )
        }

        // JSON-escaped, so the replacement matches the string as it is written inside the jsonb text.
        const inJson = (text: string) => JSON.stringify(text).slice(1, -1)
        for (const [kind, slug, old, next] of REFERENCE_TEXT_EXTRA_FIXES) {
            await q.query(
                `UPDATE ${entry} SET kind_extra = replace(kind_extra::text, $3, $4)::jsonb
                 WHERE kind = $1 AND slug = $2 AND position($3 in kind_extra::text) > 0`,
                [kind, slug, inJson(old), inJson(next)]
            )
        }

        for (const [slug, prop, old, next] of REFERENCE_TEXT_PROP_FIXES) {
            await q.query(
                `UPDATE ${DB_TABLES.DOC_PROP} AS p SET description_fallback = $4
                 FROM ${entry} AS e
                 WHERE e.id = p.entry_id AND e.kind = 'component' AND e.slug = $1 AND p.name = $2
                   AND p.description_fallback IS NOT DISTINCT FROM $3`,
                [slug, prop, old, next]
            )
        }

        for (const [slug, prop, old, next] of REFERENCE_ICON_DEFAULT_FIXES) {
            await q.query(
                `UPDATE ${DB_TABLES.DOC_PROP} AS p SET default_value = $4
                 FROM ${entry} AS e
                 WHERE e.id = p.entry_id AND e.kind = 'component' AND e.slug = $1 AND p.name = $2
                   AND p.default_value IS NOT DISTINCT FROM $3`,
                [slug, prop, old, next]
            )
        }

        await q.query(
            `UPDATE ${DB_TABLES.DOC_VALUE} AS v SET description_fallback = $2
             FROM ${entry} AS e
             WHERE e.id = v.entry_id AND e.kind = 'enum' AND e.slug = 'density' AND v.description_fallback = $1`,
            [...REFERENCE_TEXT_DENSITY_VALUE]
        )
        await q.query(
            `DELETE FROM ${DB_TABLES.DOC_EXAMPLE} AS x USING ${entry} AS e
             WHERE e.id = x.entry_id AND e.kind = 'enum' AND e.slug = 'density' AND x.title_fallback = $1`,
            [REFERENCE_TEXT_DENSITY_EXAMPLE]
        )
    }

    public async down (): Promise<void> {
        // Data correction: nothing to restore (see the header).
    }
}
