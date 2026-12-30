/**
 * RenameStructuralVariants — the `variant` prop of Audio, Bracket, Skeleton, SliderField and Tab is renamed (#1011).
 *
 * Moves the rows in place (enum / type / const slugs, prop names, relation targets) and rewrites the examples
 * and texts. Without it, `docs:sync` would orphan the old rows with their curated prose, and every example would
 * keep writing `variant=`.
 *
 * Every statement only touches what still carries the old name: idempotent, and a no-op on an empty database.
 * `down` restores the slugs, symbols and prop names; the example markup and the prose are NOT reverted.
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'
import {
    STRUCTURAL_PROP_RENAMES,
    STRUCTURAL_SLUG_RENAMES,
    STRUCTURAL_SYMBOL_RENAMES,
    STRUCTURAL_TEXTS
} from '../../../consts/db-migrations.const'

export class RenameStructuralVariants1797100000001 implements MigrationInterface {
    name = 'RenameStructuralVariants1797100000001'

    public async up (q: QueryRunner): Promise<void> {
        for (const [from, to] of STRUCTURAL_SYMBOL_RENAMES) await this.replaceText(q, `\\m${from}\\M`, to)
        for (const [kind, from, to] of STRUCTURAL_SLUG_RENAMES) await this.renameSlug(q, kind, from, to)
        for (const [slug, prop] of STRUCTURAL_PROP_RENAMES) await this.renameProp(q, slug, 'variant', prop)

        for (const [slug, prop] of STRUCTURAL_PROP_RENAMES.filter(([slug]) => slug !== 'tab')) {
            const pascal = slug.replace(/(^|-)(\w)/g, (_match, _dash, letter: string) => letter.toUpperCase())
            await this.replaceText(q, `(\\m(?:origam-${slug}|Origam${pascal})\\s[^<>]*)\\mvariant=`, `\\1${prop}=`)
            await q.query(
                `UPDATE ${DB_TABLES.DOC_ENTRY} SET kind_extra = replace(replace(kind_extra::text,
                    '"prop": "variant"', '"prop": "' || $2::text || '"'),
                    '"labelFallback": "Variant"', '"labelFallback": "' || initcap($2::text) || '"')::jsonb
                 WHERE kind = 'component' AND slug = $1 AND strpos(kind_extra::text, '"prop": "variant"') > 0`,
                [slug, prop]
            )
            await q.query(
                `UPDATE ${DB_TABLES.DOC_ENTRY} SET kind_extra = regexp_replace(kind_extra::text, '\\mvariant=', $2, 'g')::jsonb
                 WHERE kind = 'component' AND slug = $1 AND kind_extra::text ~ '\\mvariant='`,
                [slug, `${prop}=`]
            )
            await q.query(
                `UPDATE ${DB_TABLES.DOC_PROP} SET description_fallback = regexp_replace(description_fallback, '\\mvariant=', $3, 'g')
                 WHERE description_fallback ~ '\\mvariant='
                   AND entry_id IN (SELECT id FROM ${DB_TABLES.DOC_ENTRY}
                                    WHERE (kind = 'component' AND slug = $1) OR (kind = 'interface' AND slug = $2))`,
                [slug, `i-${slug}-props`, `${prop}=`]
            )
        }
        for (const [from, to] of STRUCTURAL_TEXTS) await this.replaceText(q, from.replace(/[.()]/g, '\\$&'), to)
    }

    public async down (q: QueryRunner): Promise<void> {
        for (const [slug, prop] of STRUCTURAL_PROP_RENAMES) await this.renameProp(q, slug, prop, 'variant')
        for (const [kind, from, to] of STRUCTURAL_SLUG_RENAMES) await this.renameSlug(q, kind, to, from)
        for (const [from, to] of STRUCTURAL_SYMBOL_RENAMES) await this.replaceText(q, `\\m${to}\\M`, from)
    }

    private async renameSlug (q: QueryRunner, kind: string, from: string, to: string): Promise<void> {
        await q.query(
            `UPDATE ${DB_TABLES.DOC_ENTRY} SET slug = $3 WHERE kind = $1 AND slug = $2
             AND NOT EXISTS (SELECT 1 FROM ${DB_TABLES.DOC_ENTRY} WHERE kind = $1 AND slug = $3)`,
            [kind, from, to]
        )
        await q.query(`UPDATE ${DB_TABLES.DOC_RELATION} SET to_slug = $3 WHERE to_kind = $1 AND to_slug = $2`, [kind, from, to])
        await q.query(`UPDATE ${DB_TABLES.DOC_PROP} SET type_slug = $3 WHERE type_kind = $1 AND type_slug = $2`, [kind, from, to])
    }

    private async renameProp (q: QueryRunner, slug: string, from: string, to: string): Promise<void> {
        await q.query(
            `UPDATE ${DB_TABLES.DOC_PROP} AS p SET name = $4 WHERE p.name = $3
             AND p.entry_id IN (SELECT id FROM ${DB_TABLES.DOC_ENTRY}
                                WHERE (kind = 'component' AND slug = $1) OR (kind = 'interface' AND slug = $2))
             AND NOT EXISTS (SELECT 1 FROM ${DB_TABLES.DOC_PROP} AS t WHERE t.entry_id = p.entry_id AND t.name = $4)`,
            [slug, `i-${slug}-props`, from, to]
        )
        // Les aperçus de la fiche passent leurs props telles quelles au composant.
        await q.query(
            `UPDATE ${DB_TABLES.DOC_ENTRY}
             SET kind_extra = jsonb_set(kind_extra, '{previewVariants}',
                 replace((kind_extra->'previewVariants')::text, '"' || $2::text || '": ', '"' || $3::text || '": ')::jsonb)
             WHERE kind = 'component' AND slug = $1 AND strpos((kind_extra->'previewVariants')::text, '"' || $2::text || '": ') > 0`,
            [slug, from, to]
        )
    }

    /** Regex replacement over every column that carries code or curated prose. */
    private async replaceText (q: QueryRunner, pattern: string, replacement: string): Promise<void> {
        const columns: ReadonlyArray<readonly [string, ReadonlyArray<string>]> = [
            [DB_TABLES.DOC_ENTRY, ['name', 'description_fallback', 'definition', 'value']],
            [DB_TABLES.DOC_EXAMPLE, ['title_fallback', 'code']],
            [DB_TABLES.DOC_PROP, ['type_label', 'description_fallback']],
            [DB_TABLES.DOC_VALUE, ['value']],
            [DB_TABLES.DOC_RELATION, ['to_name']]
        ]
        for (const [table, names] of columns) {
            for (const column of names) {
                await q.query(
                    `UPDATE ${table} SET ${column} = regexp_replace(${column}, $1, $2, 'g') WHERE ${column} ~ $1`,
                    [pattern, replacement]
                )
            }
        }
        await q.query(
            `UPDATE ${DB_TABLES.DOC_ENTRY} SET kind_extra = regexp_replace(kind_extra::text, $1, $2, 'g')::jsonb
             WHERE kind_extra::text ~ $1`,
            [pattern, replacement]
        )
    }
}
