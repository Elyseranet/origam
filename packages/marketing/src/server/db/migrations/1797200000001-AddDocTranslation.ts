/**
 * AddDocTranslation — adds `doc_translation` (#325): the translated reference
 * prose, one row per (i18n key, locale). `down` drops the table and with it any
 * manually edited translation: export it first if `edited_by_user` rows exist.
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'
import { DOC_SET_UPDATED_AT_FN } from '../../../consts/db-migrations.const'

export class AddDocTranslation1797200000001 implements MigrationInterface {
    name = 'AddDocTranslation1797200000001'

    public async up (q: QueryRunner): Promise<void> {
        await q.query(`CREATE TABLE IF NOT EXISTS ${DB_TABLES.DOC_TRANSLATION} (
            id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
            created_at timestamptz NOT NULL DEFAULT now(),
            updated_at timestamptz NOT NULL DEFAULT now(),
            key text NOT NULL,
            locale text NOT NULL,
            value text NOT NULL,
            source_hash text NOT NULL,
            edited_by_user boolean NOT NULL DEFAULT false,
            CONSTRAINT doc_translation_key_locale_uq UNIQUE (key, locale));`)

        await q.query(`CREATE INDEX IF NOT EXISTS doc_translation_locale_idx ON ${DB_TABLES.DOC_TRANSLATION} (locale);`)

        await q.query(`CREATE TRIGGER ${DB_TABLES.DOC_TRANSLATION}_set_updated_at
            BEFORE UPDATE ON ${DB_TABLES.DOC_TRANSLATION}
            FOR EACH ROW EXECUTE FUNCTION ${DOC_SET_UPDATED_AT_FN}();`)
    }

    public async down (q: QueryRunner): Promise<void> {
        await q.query(`DROP TABLE IF EXISTS ${DB_TABLES.DOC_TRANSLATION} CASCADE;`)
    }
}
