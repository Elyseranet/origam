/** Textes du site modifiables depuis `/admin` (#1544). */

/** Préfixes des clés i18n de chaque page modifiable : ajouter une page = ajouter une ligne ici. */
export const SITE_TEXT_PAGES: Readonly<Record<string, readonly string[]>> = {
    home: ['home.', 'a11y.themes_']
}

export const SITE_TEXT_MAX_LENGTH = 1000

/** Nom du `useState` qui porte les surcharges du rendu serveur jusqu'au client. */
export const SITE_TEXT_STATE_KEY = 'site_text'

export const SITE_TEXT_CACHE_NAME = 'site-text'
export const SITE_TEXT_CACHE_KEY = 'all'

/** Au-delà, le site rend les textes des fichiers : une base lente ne retient pas les pages. */
export const SITE_TEXT_DB_TIMEOUT_MS = 1500
