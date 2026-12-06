import { LEGAL_DEFAULTS, LEGAL_HOST_FIELDS, LEGAL_PLACEHOLDER_VALUES, LEGAL_PUBLISHER_FIELDS } from '../consts/legal.const'
import type { ILegalConfig, ILegalRow } from '../interfaces/legal.interface'
import { useT } from './useT'

/**
 * Publisher identity comes from runtimeConfig.public.legal, fed by the shared
 * Coolify server variables (NUXT_PUBLIC_LEGAL_* -> {{server.LEGAL_*}}).
 * An empty value reads "to complete" outside production and is omitted in
 * production (the pre-delivery check blocks a release with empty values).
 */
export function useLegal () {
    const { t } = useT()
    const config = useRuntimeConfig().public
    const legal: ILegalConfig = { ...LEGAL_DEFAULTS, ...(config.legal as Partial<ILegalConfig>) }
    const isProduction = !import.meta.dev

    const toRows = (fields: ReadonlyArray<keyof ILegalConfig>): ILegalRow[] => fields
        .map((key) => {
            const raw = String(legal[key] ?? '').trim()
            // A placeholder concatenated with itself ("A_COMPLETERA_COMPLETER") is still a placeholder.
            const value = LEGAL_PLACEHOLDER_VALUES.some(p => raw.toUpperCase().replaceAll(p, '') === '' && raw !== '') ? '' : raw

            return {
                key,
                label: t(`legal_notice.field_${key.replace(/[A-Z]/g, c => `_${c.toLowerCase()}`)}`, key),
                value: value || t('legal_notice.to_complete', 'To complete'),
                isMissing: !value
            }
        })
        .filter(row => !(isProduction && row.isMissing))

    return {
        publisherRows: toRows(LEGAL_PUBLISHER_FIELDS),
        hostRows: toRows(LEGAL_HOST_FIELDS)
    }
}
