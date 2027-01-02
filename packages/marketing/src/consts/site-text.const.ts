/** Textes du site modifiables depuis `/admin` (#1544). */

import type { ISiteTextPage } from '../interfaces/site-text.interface'

/** Pages modifiables, dans l'ordre du menu : préfixes des clés i18n lues par la page. Ajouter une page = ajouter une ligne ici. */
export const SITE_TEXT_PAGES: Readonly<Record<string, ISiteTextPage>> = {
    home: { labelKey: 'admin.site_text.page.home', labelFallback: 'Home', prefixes: ['home.', 'a11y.themes_'] },
    'why-origam': { labelKey: 'admin.site_text.page.why_origam', labelFallback: 'Why origam?', prefixes: ['why_origam.'] },
    theming: { labelKey: 'admin.site_text.page.theming', labelFallback: 'Theming', prefixes: ['theming.'] },
    installation: { labelKey: 'admin.site_text.page.installation', labelFallback: 'Installation', prefixes: ['installation.'] },
    stability: { labelKey: 'admin.site_text.page.stability', labelFallback: 'Stability', prefixes: ['stability.'] },
    migration: { labelKey: 'admin.site_text.page.migration', labelFallback: 'Migration', prefixes: ['migration.'] },
    roadmap: { labelKey: 'admin.site_text.page.roadmap', labelFallback: 'Roadmap', prefixes: ['roadmap.'] },
    support: { labelKey: 'admin.site_text.page.support', labelFallback: 'Support', prefixes: ['support.', 'a11y.donate_qr'] },
    contact: { labelKey: 'admin.site_text.page.contact', labelFallback: 'Contact', prefixes: ['contact.'] },
    enso: { labelKey: 'admin.site_text.page.enso', labelFallback: 'Enso', prefixes: ['enso_demo.'] },
    legal: { labelKey: 'admin.site_text.page.legal', labelFallback: 'Legal notice', prefixes: ['legal_notice.'] },
    privacy: { labelKey: 'admin.site_text.page.privacy', labelFallback: 'Privacy', prefixes: ['privacy.'] },
    common: { labelKey: 'admin.site_text.page.common', labelFallback: 'Header and footer', prefixes: ['nav.', 'cta.', 'footer.', 'chrome.', 'brand.', 'a11y.skip_to_content', 'a11y.toggle_theme', 'a11y.search', 'a11y.star_count', 'a11y.language', 'a11y.github', 'enso_demo.mode_'] }
}

/** Les champs ne sont montés qu'à l'approche : 270 textes d'un coup prenaient 3 s à afficher. */
export const SITE_TEXT_LAZY_OPTIONS = { rootMargin: '600px' }

export const SITE_TEXT_MAX_LENGTH = 1000

/** Nom du `useState` qui porte les surcharges du rendu serveur jusqu'au client. */
export const SITE_TEXT_STATE_KEY = 'site_text'

export const SITE_TEXT_CACHE_NAME = 'site-text'
export const SITE_TEXT_CACHE_KEY = 'all'

/** Au-delà, le site rend les textes des fichiers : une base lente ne retient pas les pages. */
export const SITE_TEXT_DB_TIMEOUT_MS = 1500
