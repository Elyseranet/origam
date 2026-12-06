import { inject, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'

import { PLAYGROUND_DEFAULT_LOCALE, PLAYGROUND_DICTIONARIES, PLAYGROUND_LOCALE_KEY } from '../../consts/Commons/locale.const'
import type { TPlaygroundLocale } from '../../types/Commons/locale.type'

/*********************************************************
 * useT
 *
 * @description
 * A dependency-free `t(key, fallback)` lookup for this package. No
 * `vue-i18n` / `@intlify` import — the embeddable playground ships as a
 * small workspace package consumed by `packages/marketing`, and a flat JSON
 * lookup covers the one contract the repo-wide convention requires
 * (`t('key', 'fallback')`, keys in snake_case) without pulling a locale
 * negotiation runtime into a library whose host may already own one.
 *
 * @description
 * Flat dictionary per locale (`en.json`, `fr.json`), dotted-path lookup
 * (`playground.topbar.catalog_button`), `{param}` interpolation via
 * `replaceAll` — the same shape the other origam packages' own `useT.ts`
 * implement.
 *
 * @description
 * Locale: the argument wins, then the one `<playground>` provides from its
 * `locale` prop, then English. It is read at each `t()` call, so a
 * reactive source re-renders the templates that call `t`.
 ********************************************************/
export function resolvePlaygroundLocale (locale?: string | null): TPlaygroundLocale {
    const code = (locale ?? '').toLowerCase().split(/[-_]/)[0] as TPlaygroundLocale

    return code in PLAYGROUND_DICTIONARIES ? code : PLAYGROUND_DEFAULT_LOCALE
}

export function useT (locale?: MaybeRefOrGetter<string | undefined>) {
    const source = locale ?? inject(PLAYGROUND_LOCALE_KEY, undefined)

    const t = (key: string, fallback?: string, named?: Record<string, string | number>): string => {
        const value = PLAYGROUND_DICTIONARIES[resolvePlaygroundLocale(toValue(source))][key]
        let out = value ?? fallback ?? key

        if (named) {
            for (const [paramName, paramValue] of Object.entries(named)) {
                out = out.replaceAll(`{${paramName}}`, String(paramValue))
            }
        }

        return out
    }

    return { t }
}
