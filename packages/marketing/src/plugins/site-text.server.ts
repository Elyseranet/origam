/**
 * Surcharges de textes (#1544) posées dans le `useState` avant le rendu : le payload les porte au client,
 * donc aucun clignotement à l'hydratation. Base indisponible → textes des fichiers de langue.
 */

import { SITE_TEXT_STATE_KEY } from '~/consts/site-text.const'
import { siteTextService } from '~/services/site-text.service'
import type { TSiteTextOverrides } from '~/types/site-text.type'

export default defineNuxtPlugin(async () => {
    const overrides = useState<TSiteTextOverrides>(SITE_TEXT_STATE_KEY, () => ({}))
    overrides.value = await siteTextService.getOverrides().catch(() => ({}))
})
