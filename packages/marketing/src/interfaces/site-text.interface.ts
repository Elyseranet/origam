import type { TLocaleCode } from '~/types/i18n.type'

export interface ISiteTextValue {
    /** Texte du fichier de langue. */
    original: string
    /** Texte saisi en admin, `null` quand le texte d'origine est affiché. */
    value: string | null
}

export interface ISiteTextItem {
    key: string
    locales: Record<TLocaleCode, ISiteTextValue>
}

export interface ISiteTextPatch {
    locale: TLocaleCode
    key: string
    /** `null` revient au texte d'origine. */
    value: string | null
}

export interface ISiteTextPage {
    labelKey: string
    labelFallback: string
    prefixes: readonly string[]
}
