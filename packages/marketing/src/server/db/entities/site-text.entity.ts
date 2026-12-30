/**
 * site-text.entity.ts — textes du site modifiés depuis `/admin` (#1544), un par clé i18n et par langue.
 * Pas de colonne « page » : les clés d'une page sont déclarées dans `consts/site-text.const.ts`.
 */

import { Column, Entity, Unique } from 'typeorm'

import { DB_TABLES } from '../../../consts/db.const'
import { DocRowBase } from './base.entity'

@Entity(DB_TABLES.SITE_TEXT)
@Unique('site_text_locale_key_uq', ['locale', 'key'])
export class SiteText extends DocRowBase {
    @Column({ type: 'text' })
    locale!: string

    @Column({ type: 'text' })
    key!: string

    @Column({ type: 'text' })
    value!: string
}
