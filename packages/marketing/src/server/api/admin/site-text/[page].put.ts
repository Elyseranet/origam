/**
 * PUT /api/admin/site-text/:page — `{ locale, key, value }`. `value: null` (ou le texte d'origine) supprime
 * la surcharge. L'accès est contrôlé par server/middleware/admin.ts.
 */

import { NITRO_HANDLERS_CACHE_STORAGE_BASE } from '../../../../consts/cache.const'
import { I18N_LOCALE_CODES } from '../../../../consts/i18n-codes.const'
import { SITE_TEXT_CACHE_KEY, SITE_TEXT_CACHE_NAME } from '../../../../consts/site-text.const'
import type { ISiteTextPatch } from '../../../../interfaces/site-text.interface'
import type { TSiteTextError } from '../../../../types/site-text.type'
import { useDb } from '../../../../utils/db.util'
import { loadLocaleMessages } from '../../../../utils/site-text-store.util'
import { checkSiteTextValue, siteTextKeys } from '../../../../utils/site-text.util'
import { SiteText } from '../../../db/entities'

const reject = (code: TSiteTextError) => createError({ statusCode: 400, statusMessage: code, data: { code } })

export default defineEventHandler(async (event) => {
    const { locale, key, value } = (await readBody<Partial<ISiteTextPatch>>(event)) ?? {}
    if (!locale || !I18N_LOCALE_CODES.includes(locale)) throw reject('unknown_locale')

    const messages = await loadLocaleMessages()
    if (typeof key !== 'string' || !siteTextKeys(getRouterParam(event, 'page') ?? '', messages.en).includes(key)) throw reject('unknown_key')
    if (value !== null && typeof value !== 'string') throw reject('empty')

    const original = messages[locale][key] ?? ''
    const next = value === original ? null : value
    if (next !== null) {
        const error = checkSiteTextValue(next, original)
        if (error) throw reject(error)
    }

    const repo = (await useDb()).getRepository(SiteText)
    if (next === null) await repo.delete({ locale, key })
    else await repo.upsert({ locale, key, value: next }, ['locale', 'key'])

    // Non bloquant : l'écriture est faite, le TTL reste le filet.
    await useStorage()
        .removeItem(`${ NITRO_HANDLERS_CACHE_STORAGE_BASE }:${ SITE_TEXT_CACHE_NAME }:${ SITE_TEXT_CACHE_KEY }.json`)
        .catch(error => console.error('[site-text] purge du cache échouée — expiration au TTL', error))

    return { value: next }
})
