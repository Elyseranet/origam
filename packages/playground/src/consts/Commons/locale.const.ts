import type { InjectionKey, MaybeRefOrGetter } from 'vue'

import EN from '../../assets/locales/en.json'
import FR from '../../assets/locales/fr.json'
import type { TPlaygroundLocale } from '../../types/Commons/locale.type'

export const PLAYGROUND_DEFAULT_LOCALE: TPlaygroundLocale = 'en'

/** One flat dictionary per locale — adding a language means adding a row here and a JSON file. */
export const PLAYGROUND_DICTIONARIES: Record<TPlaygroundLocale, Record<string, string>> = { en: EN, fr: FR }

/** Provided by `<playground>` from its `locale` prop; read by `useT` when no explicit locale is given. */
export const PLAYGROUND_LOCALE_KEY: InjectionKey<MaybeRefOrGetter<string | undefined>> = Symbol('origam:playground-locale')
