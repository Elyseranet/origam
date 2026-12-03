import { useI18n } from 'vue-i18n'
import type { IPluralFallback } from '~/interfaces/i18n.interface'

/**
 * Thin i18n helper enforcing the `t('key', 'fallback')` contract used across
 * the marketing site. When the key is missing from the active locale we return
 * the inline fallback instead of leaking the raw key into the DOM — so a not-
 * yet-translated string still renders human-readable copy.
 */
export function useT () {
    const { t: $t, te, locale, locales } = useI18n()

    const t = (key: string, fallback?: string, named?: Record<string, unknown>): string => {
        if (te(key)) {
            return named ? $t(key, named) : $t(key)
        }

        return fallback ?? key
    }

    /** Libellé chiffré au pluriel : `<key>.one` / `<key>.other` selon `Intl.PluralRules` de la locale (FR : 0 et 1 → `one`). */
    const tn = (key: string, count: number, fallback: IPluralFallback, named: Record<string, string | number> = {}): string => {
        const form = new Intl.PluralRules(locale.value).select(count) === 'one' ? 'one' : 'other'
        const values = { ...named, count }

        // Le repli n'est pas interpolé par vue-i18n : ses `{x}` sont posés ici.
        return Object.entries(values).reduce((text, [name, value]) => text.replaceAll(`{${ name }}`, String(value)), t(`${ key }.${ form }`, fallback[form], values))
    }

    return { t, tn, locale, locales }
}
