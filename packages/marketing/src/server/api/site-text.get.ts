/**
 * GET /api/site-text — les textes surchargés, toutes langues. Lu au rendu serveur (plugins/site-text.server.ts).
 * `swr: false` : après un enregistrement (cache purgé) ou une base en panne, rien de périmé n'est servi.
 */

import { REFERENCE_CACHE_TTL_SECONDS } from '../../consts/cache.const'
import { SITE_TEXT_CACHE_KEY, SITE_TEXT_CACHE_NAME } from '../../consts/site-text.const'
import { loadSiteTextOverrides } from '../../utils/site-text-store.util'

export default defineCachedEventHandler(() => loadSiteTextOverrides(), {
    maxAge: REFERENCE_CACHE_TTL_SECONDS,
    swr: false,
    name: SITE_TEXT_CACHE_NAME,
    getKey: () => SITE_TEXT_CACHE_KEY
})
