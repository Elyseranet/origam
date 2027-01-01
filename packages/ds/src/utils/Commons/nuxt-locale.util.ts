import type { IOrigamOptions } from '../../interfaces/Commons/commons.interface'
import type { IOrigamNuxtRuntimeConfig } from '../../interfaces/Commons/nuxt-module.interface'

/*********************************************************
 * nuxtLocaleOptions
 *
 * @description
 * `createOrigam()` options built from the Nuxt module `locale`
 * setting.
 *
 * @remarks
 * Shared by `plugin.client.ts` and `plugin.server.ts`: different
 * locales would render different built-in strings on the server and
 * at hydration. The empty object leaves `createLocale()` its
 * defaults.
 *
 * @param config Module runtime config.
 * @returns Options with `locale`, or an empty object.
 ********************************************************/
export function nuxtLocaleOptions (config: Pick<IOrigamNuxtRuntimeConfig, 'locale'>): Pick<IOrigamOptions, 'locale'> {
    return config.locale ? { locale: config.locale } : {}
}
