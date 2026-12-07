/**
 * SettleComponentKindExtra — brings the curated `kind_extra` of the component rows back in line with the components'
 * real API (#1778, guard `guard:seed-sync` / #1029), for databases that already hold the rows (the fixtures carry the
 * same values for an EMPTY database):
 *
 *  - `exposed`: 37 components expose (`defineExpose`) members their catalogue entry never listed — 34 had no `exposed`
 *    at all, three (List, ListGroup, ListItem) a partial one. The missing members are APPENDED; what is already there
 *    keeps its curated text;
 *  - `exposed`: Skeleton listed five members (`css`, `id`, `isLoaded`, `load`, `unload`) its `.vue` does not expose
 *    (it only exposes `filterProps`). They are removed;
 *  - `playground.controls`: 19 controls drive a prop that no component declares any more (icons' `disabled`, the
 *    `hover*` / `flat` props removed from the DS, `mobile` — a `useDisplay` value, not a prop…). They are removed.
 *
 * Every statement is conditional on the faulty value: idempotent, and a no-op on a database that is clean.
 * Rollback (`down`): none — the previous values were gaps and entries describing something that does not exist;
 * to go back, re-seed from an earlier commit.
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'
import {
    CATALOGUE_EXPOSED_BY_SLUG,
    CATALOGUE_EXPOSED_MEMBERS,
    CATALOGUE_PHANTOM_EXPOSED,
    CATALOGUE_STALE_CONTROLS
} from '../../../consts/db-migrations.const'

const snake = (s: string): string => s.replace(/[A-Z]/g, c => `_${c.toLowerCase()}`)

/** One `exposed` entry, in the shape the catalogue stores (same key scheme as the other entries of the family). */
const exposedMember = (slug: string, name: string) => {
    const [type, description] = CATALOGUE_EXPOSED_MEMBERS[name]!
    return {
        name,
        type,
        descriptionKey: `components.${slug.replace(/-/g, '_')}.exposed.${snake(name)}`,
        descriptionFallback: description
    }
}

export class SettleComponentKindExtra1796600000001 implements MigrationInterface {
    name = 'SettleComponentKindExtra1796600000001'

    public async up (q: QueryRunner): Promise<void> {
        const table = DB_TABLES.DOC_ENTRY

        for (const [slug, names] of Object.entries(CATALOGUE_PHANTOM_EXPOSED)) {
            await q.query(
                `UPDATE ${table} SET kind_extra = jsonb_set(kind_extra, '{exposed}',
                    (SELECT COALESCE(jsonb_agg(e), '[]'::jsonb) FROM jsonb_array_elements(kind_extra->'exposed') AS e
                     WHERE NOT (e->>'name' = ANY($2::text[]))))
                 WHERE kind = 'component' AND slug = $1 AND jsonb_typeof(kind_extra->'exposed') = 'array'`,
                [slug, names]
            )
        }

        for (const [slug, names] of Object.entries(CATALOGUE_EXPOSED_BY_SLUG)) {
            await q.query(
                `UPDATE ${table} SET kind_extra = jsonb_set(COALESCE(kind_extra, '{}'::jsonb), '{exposed}',
                    COALESCE(kind_extra->'exposed', '[]'::jsonb) || (
                        SELECT COALESCE(jsonb_agg(m), '[]'::jsonb) FROM jsonb_array_elements($2::jsonb) AS m
                        WHERE NOT (COALESCE(kind_extra->'exposed', '[]'::jsonb)
                                   @> jsonb_build_array(jsonb_build_object('name', m->>'name')))))
                 WHERE kind = 'component' AND slug = $1`,
                [slug, JSON.stringify(names.map(n => exposedMember(slug, n)))]
            )
        }

        for (const [slug, props] of Object.entries(CATALOGUE_STALE_CONTROLS)) {
            await q.query(
                `UPDATE ${table} SET kind_extra = jsonb_set(kind_extra, '{playground,controls}',
                    (SELECT COALESCE(jsonb_agg(c), '[]'::jsonb) FROM jsonb_array_elements(kind_extra->'playground'->'controls') AS c
                     WHERE NOT (c->>'prop' = ANY($2::text[]))))
                 WHERE kind = 'component' AND slug = $1 AND jsonb_typeof(kind_extra->'playground'->'controls') = 'array'`,
                [slug, props]
            )
        }
    }

    public async down (): Promise<void> {
        // Data correction: nothing to restore (see the header).
    }
}
