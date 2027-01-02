import { ref, watch } from 'vue'

import { useTheme } from '../composables/Commons/theme.composable'

import type { IOrigamNuxtRuntimeConfig } from '../interfaces/Commons/nuxt-module.interface'

import { createOrigamForNuxt as createOrigam } from '#origam-create'

import { nuxtIconsOptions } from '../utils/Commons/nuxt-icons.util'
import { nuxtLocaleOptions } from '../utils/Commons/nuxt-locale.util'

import { isModePinned, knownBrand } from '../utils/Commons/apply-theme.util'
import { keepThemeStylesLast } from '../utils/Commons/lite-style-order.util'

import type { TMode, TTheme } from '../types/Commons/theme.type'

import { defineNuxtPlugin, useCookie, useRuntimeConfig } from '#app'
import type { NuxtApp } from '#app'

export default defineNuxtPlugin({
    name: 'origam:client',
    setup (nuxtApp: NuxtApp) {
        const runtimeConfig = useRuntimeConfig().public as { origam: IOrigamNuxtRuntimeConfig }
        const config = runtimeConfig.origam

        const themeCookie = useCookie<string | null>(config.cookieName, {
            maxAge: config.cookieMaxAge,
            sameSite: 'lax',
            path: '/'
        })
        const modeCookie = useCookie<string | null>(config.modeCookieName, {
            maxAge: config.cookieMaxAge,
            sameSite: 'lax',
            path: '/'
        })

        const modePinned = isModePinned(modeCookie.value, config.defaultMode)

        const themeFromDom = (typeof document !== 'undefined' && document.documentElement.dataset.theme) || null

        /*********************************************************
         * Brand and mode
         *
         * @description
         * The brand may stay `auto`, which removes its attribute. ⛔
         * `data-mode` must always be concrete: the token matrix has no rule
         * without a mode. The stored intent is kept, and the resolved value
         * goes to the DOM.
         ********************************************************/
        const initialTheme = (knownBrand(themeFromDom, config.themes) ?? knownBrand(themeCookie.value, config.themes) ?? config.defaultTheme) as TTheme
        const initialMode = (modeCookie.value ?? config.defaultMode) as TMode

        /*********************************************************
         * ssr: true
         *
         * @description
         * ⛔ Required for hydration. Without it, the first client render reads
         * the real window width while the server used 0, and every component
         * that depends on `mobile` mismatches. The real width is applied after
         * hydration.
         ********************************************************/
        const themes = config.themes ?? []
        const code = { highlighter: () => import('#origam-shiki') }
        if (config.lite) keepThemeStylesLast(document)
        const origam = createOrigam({ themes, ssr: true, code, ...nuxtLocaleOptions(config), ...nuxtIconsOptions(config) })
        nuxtApp.vueApp.use(origam)

        const themeApi = useTheme()
        themeApi.setTheme(initialTheme)
        themeApi.setMode(initialMode)

        /*********************************************************
         * Default props of the active theme
         *
         * @description
         * ⛔ `defaultsRef.value` is replaced by a new object on each change,
         * never mutated, so that the computeds run again. The `auto` brand
         * maps to an empty name.
         ********************************************************/
        /*********************************************************
         * Hydration-safe defaults (#1103)
         *
         * @description
         * `modePinned` is read BEFORE `setMode` / the cookie watcher can touch the cookie.
         * @description
         * Mode NOT pinned: the server cannot know the system mode, so it seeded the
         * props for LIGHT (its tokens come from `@media`). The hydration render must
         * use the same, hence `hydrated` starts false and flips on `app:mounted`,
         * switching the props to the real system mode.
         ********************************************************/
        const hydrated = ref(modePinned)
        if (!modePinned) {
            nuxtApp.hook('app:mounted', () => {
                hydrated.value = true
            })
        }
        watch(
            [themeApi.theme, themeApi.resolvedMode, hydrated],
            ([brand, mode, isHydrated]) => {
                origam._defaultsRef.value = origam._activeDefaultsFor(
                    brand === 'auto' ? '' : brand,
                    isHydrated ? mode : 'light'
                )
            },
            { immediate: true }
        )

        watch(themeApi.theme, (next) => {
            themeCookie.value = next as string
        }, { flush: 'post' })

        watch(themeApi.mode, (next) => {
            modeCookie.value = next as string
        }, { flush: 'post' })

        return {
            provide: {
                origam: {
                    theme: initialTheme,
                    mode: initialMode
                }
            }
        }
    }
})
