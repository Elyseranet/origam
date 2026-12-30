import type { TSiteTextError } from '~/types/site-text.type'

/** Message affiché sous le champ pour chaque refus du serveur : `[clé i18n, repli]`. */
export const SITE_TEXT_ERROR_MESSAGES: Readonly<Record<TSiteTextError | 'server_error', readonly [string, string]>> = {
    unknown_page: ['admin.site_text.error_unknown_key', 'This text can no longer be edited. Reload the page.'],
    unknown_locale: ['admin.site_text.error_unknown_key', 'This text can no longer be edited. Reload the page.'],
    unknown_key: ['admin.site_text.error_unknown_key', 'This text can no longer be edited. Reload the page.'],
    empty: ['admin.site_text.error_empty', 'The text cannot be empty.'],
    too_long: ['admin.site_text.error_too_long', 'The text is limited to 1000 characters.'],
    placeholder_missing: ['admin.site_text.error_placeholder_missing', 'Keep every value in braces from the original text.'],
    server_error: ['admin.site_text.error_server', 'Saving failed. Try again.']
}
