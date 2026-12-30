/**
 * AddSiteText (#1544) — table `site_text` : les textes du site surchargés depuis `/admin`.
 * `down` supprime la table (les surcharges sont perdues, le site reprend les textes des fichiers).
 */

import type { MigrationInterface, QueryRunner } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'
import { DOC_SET_UPDATED_AT_FN, DOC_SQL_BASE_COLUMNS } from '../../../consts/db-migrations.const'

export class AddSiteText1798200000001 implements MigrationInterface {
    name = 'AddSiteText1798200000001'

    public async up (q: QueryRunner): Promise<void> {
        await q.query(`CREATE TABLE IF NOT EXISTS ${DB_TABLES.SITE_TEXT} (${DOC_SQL_BASE_COLUMNS},
            locale text NOT NULL,
            key text NOT NULL,
            value text NOT NULL,
            CONSTRAINT site_text_locale_key_uq UNIQUE (locale, key));`)

        await q.query(`CREATE TRIGGER ${DB_TABLES.SITE_TEXT}_set_updated_at
            BEFORE UPDATE ON ${DB_TABLES.SITE_TEXT}
            FOR EACH ROW EXECUTE FUNCTION ${DOC_SET_UPDATED_AT_FN}();`)
    }

    public async down (q: QueryRunner): Promise<void> {
        await q.query(`DROP TABLE IF EXISTS ${DB_TABLES.SITE_TEXT};`)
    }
}
