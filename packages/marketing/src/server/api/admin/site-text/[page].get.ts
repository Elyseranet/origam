/** GET /api/admin/site-text/:page — chaque texte de la page : original et surcharge, par langue. */

import { I18N_LOCALE_CODES } from '../../../../consts/i18n-codes.const'
import type { ISiteTextItem } from '../../../../interfaces/site-text.interface'
import { loadLocaleMessages, loadSiteTextOverrides } from '../../../../utils/site-text-store.util'
import { siteTextKeys } from '../../../../utils/site-text.util'

export default defineEventHandler(async (event): Promise<ISiteTextItem[]> => {
    const messages = await loadLocaleMessages()
    const keys = siteTextKeys(getRouterParam(event, 'page') ?? '', messages.en)
    if (!keys.length) throw createError({ statusCode: 404, statusMessage: 'unknown_page' })

    const overrides = await loadSiteTextOverrides()

    return keys.map(key => ({
        key,
        locales: Object.fromEntries(I18N_LOCALE_CODES.map(locale => [locale, {
            original: messages[locale][key] ?? '',
            value: overrides[locale]?.[key] ?? null
        }])) as ISiteTextItem['locales']
    }))
})
