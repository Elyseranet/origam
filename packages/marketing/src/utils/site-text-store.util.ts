/** Lecture serveur des textes du site (#1544) : fichiers de langue (asset `locales`) et table `site_text`. */

import { I18N_LOCALE_CODES } from '../consts/i18n-codes.const'
import { SITE_TEXT_DB_TIMEOUT_MS } from '../consts/site-text.const'
import { SiteText } from '../server/db/entities'
import type { TLocaleCode } from '../types/i18n.type'
import type { TSiteTextOverrides } from '../types/site-text.type'
import { useDb } from './db.util'
import { flattenMessages } from './site-text.util'

export async function loadLocaleMessages (): Promise<Record<TLocaleCode, Record<string, string>>> {
    const storage = useStorage('assets:locales')
    const entries = await Promise.all(I18N_LOCALE_CODES.map(async locale => [locale, flattenMessages(await storage.getItem(`${ locale }.json`) as object)] as const))

    return Object.fromEntries(entries) as Record<TLocaleCode, Record<string, string>>
}

export async function loadSiteTextOverrides (): Promise<TSiteTextOverrides> {
    let timer: ReturnType<typeof setTimeout> | undefined
    const timeout = new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(createError({ statusCode: 503, statusMessage: 'Database timeout' })), SITE_TEXT_DB_TIMEOUT_MS)
    })
    const rows = await Promise.race([useDb().then(db => db.getRepository(SiteText).find()), timeout]).finally(() => clearTimeout(timer))
    const overrides: TSiteTextOverrides = {}
    for (const row of rows) (overrides[row.locale as TLocaleCode] ??= {})[row.key] = row.value

    return overrides
}
