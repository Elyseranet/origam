/**
 * doc-translation.entity.ts — translated reference prose (doc_translation, #325).
 * One row per (i18n key, locale); English stays in the `*_fallback` columns.
 */

import { Column, Entity, Index, Unique } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'
import { DocRowBase } from './base.entity'

@Entity(DB_TABLES.DOC_TRANSLATION)
@Unique('doc_translation_key_locale_uq', ['key', 'locale'])
@Index('doc_translation_locale_idx', ['locale'])
export class DocTranslation extends DocRowBase {
    @Column({ type: 'text' })
    key!: string

    @Column({ type: 'text' })
    locale!: string

    @Column({ type: 'text' })
    value!: string

    /** Hash of the English text `value` translates; on mismatch the English is served. */
    @Column({ type: 'text' })
    source_hash!: string

    /** Set by a manual edit: the versioned seed never overwrites such a row. */
    @Column({ type: 'boolean', default: false })
    edited_by_user!: boolean
}
