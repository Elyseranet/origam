import { computed, inject, provide, ref } from 'vue'
import en from '../../assets/locales/en.json'
import fr from '../../assets/locales/fr.json'
import { ORIGAM_LOCALE_KEY } from '../../consts/Commons/locale.const'
import type { ILocaleInstance, ILocaleMessages, ILocaleOptions, ILocaleProps, IRtlOptions, IRtlProps } from '../../interfaces/Commons/locale.interface'
import { mergeDeep } from '../../utils/Commons/commons.util'
import { createBuiltinAdapter } from '../../utils/Commons/locale.util'
import { createRtl, provideRtl } from './rtl.composable'

const origamMessages = { en, fr }

/*********************************************************
 * createLocale
 *
 * @description
 * Plugin-side factory used by `createOrigam()` to seed the root
 * locale instance (i18n adapter + RTL state) from the host app's
 * options. Delegates the RTL half to `createRtl` (own file) rather
 * than duplicating it.
 ********************************************************/
export function createLocale (options?: ILocaleOptions & IRtlOptions) {
    const merged = mergeDeep({
        locale: 'en',
        fallbackLocale: 'en',
        messages: JSON.parse(JSON.stringify(origamMessages))
    }, options as unknown as Record<string, unknown>)

    /*********************************************************
     * vue-i18n est un peer OPTIONNEL
     *
     * @description
     * ⛔ Le chemin par défaut ne doit jamais l'importer. Un consommateur qui le
     * veut passe son propre adaptateur, construit avec
     * `createVueI18nAdapter({i18n, useI18n})` : c'est lui qui possède la
     * dépendance.
     ********************************************************/
    const locale = (options as ILocaleOptions & { adapter?: ILocaleInstance })?.adapter
        ?? createBuiltinAdapter({
            current: ref(merged.locale as string),
            fallback: ref(merged.fallbackLocale as string),
            messages: computed(() => merged.messages as ILocaleMessages)
        })

    const rtl = createRtl(locale, options)

    return {...locale, ...rtl}
}

/*********************************************************
 * useLocale
 *
 * @description
 * Reads the injected locale instance (i18n adapter + RTL state).
 * Independent from `useRtl` at the call level (both inject
 * `ORIGAM_LOCALE_KEY` separately) — kept in its own file since it is
 * conceptually the locale-resolution half of the system, not RTL.
 *
 * `strict` (default `true`) preserves the exact behaviour every one of
 * the 50+ existing call sites already depends on: throw when no
 * `createOrigam()` plugin is installed. Pass `strict: false` ONLY for a
 * component that MUST keep mounting without the plugin (e.g. it sits in
 * another component's unconditionally-rendered tree, so simply mounting
 * that parent must not hard-fail) — the caller then gets `null` back and
 * is responsible for its own fallback (issue #444, `OrigamLoader`).
 *
 * @param strict Throw when no locale instance is injected; `true` by
 * default.
 ********************************************************/
export function useLocale (strict?: true): ILocaleInstance
/*********************************************************
 * useLocale (surcharge `strict: false`)
 *
 * @description
 * Variante non stricte : retourne `null` plutot que de lever quand aucun
 * `createOrigam()` n'est installe. Voir la banniere au-dessus de la
 * premiere surcharge pour le comportement complet et son unique usage
 * legitime (#444, `OrigamLoader`).
 ********************************************************/
export function useLocale (strict: false): ILocaleInstance | null
/*********************************************************
 * useLocale (implementation)
 *
 * @description
 * Lit l'instance de locale injectee sous `ORIGAM_LOCALE_KEY` ; leve si
 * absente et `strict` (defaut `true`), retourne `null` sinon. Voir la
 * banniere au-dessus de la premiere surcharge pour le detail du contrat.
 ********************************************************/
export function useLocale (strict: boolean = true): ILocaleInstance | null {
    const locale = inject(ORIGAM_LOCALE_KEY, null)

    if (!locale && strict) throw new Error('[Origam] Could not find injected locale instance')

    return locale
}

/*********************************************************
 * provideLocale
 *
 * @description
 * Provider-side hook: derives a subtree's locale + RTL state from
 * props, overriding the parent injection. Delegates the RTL half to
 * `provideRtl` (own file) rather than duplicating it.
 ********************************************************/
export function provideLocale (props: ILocaleProps & IRtlProps) {
    const locale = inject(ORIGAM_LOCALE_KEY)

    if (!locale) throw new Error('[Origam] Could not find injected locale instance')

    const i18n = locale.provide(props)
    const rtl = provideRtl(i18n, locale.rtl, props)

    const data = {...i18n, ...rtl}

    provide(ORIGAM_LOCALE_KEY, data)

    return data
}
