import type { TLocaleCode } from './i18n.type'

/** Surcharges par langue puis par clé i18n. */
export type TSiteTextOverrides = Partial<Record<TLocaleCode, Record<string, string>>>

export type TSiteTextError = 'unknown_page' | 'unknown_locale' | 'unknown_key' | 'empty' | 'too_long' | 'placeholder_missing'
