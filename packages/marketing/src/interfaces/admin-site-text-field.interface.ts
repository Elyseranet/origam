import type { ISiteTextPatch, ISiteTextValue } from '~/interfaces/site-text.interface'
import type { TLocaleCode } from '~/types/i18n.type'
import type { TSiteTextError } from '~/types/site-text.type'

export interface IAdminSiteTextFieldProps {
    textKey: string
    locale: TLocaleCode
    text: ISiteTextValue
    save: (patch: ISiteTextPatch) => Promise<{ ok: true, value: string | null } | { ok: false, error: TSiteTextError | 'server_error' }>
}
