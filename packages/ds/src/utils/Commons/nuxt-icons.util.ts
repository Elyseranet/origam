import type { IOrigamOptions } from '../../interfaces/Commons/commons.interface'
import type { IOrigamNuxtRuntimeConfig } from '../../interfaces/Commons/nuxt-module.interface'

/*********************************************************
 * nuxtIconsOptions
 *
 * @description
 * `createOrigam()` options built from the Nuxt module `icons`
 * setting.
 *
 * @param config Module runtime config.
 * @returns Options with `icons`, or an empty object.
 ********************************************************/
export function nuxtIconsOptions (config: Pick<IOrigamNuxtRuntimeConfig, 'icons'>): Pick<IOrigamOptions, 'icons'> {
    return config.icons ? { icons: config.icons } : {}
}
