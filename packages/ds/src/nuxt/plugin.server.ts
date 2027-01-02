import { createOrigamForNuxt as createOrigam } from '#origam-create'

import { nuxtIconsOptions } from '../utils/Commons/nuxt-icons.util'
import { nuxtLocaleOptions } from '../utils/Commons/nuxt-locale.util'

import { isModePinned, knownBrand } from '../utils/Commons/apply-theme.util'
import { renderThemeCss } from '../utils/Commons/theme-ssr.util'
import { getSsrSharedCss } from '../utils/Commons/ssr-styles.util'
import { SHARED_STYLE_TAG_ID } from '../consts/Commons/ssr-style.const'

import type { IOrigamNuxtRuntimeConfig } from '../interfaces/Commons/nuxt-module.interface'

import { ORIGAM_MODE_ATTR, ORIGAM_MODE_DARK, ORIGAM_MODE_LIGHT, ORIGAM_THEME_ATTR, ORIGAM_THEME_AUTO } from '../consts/Commons/theme.const'

import type { TMode, TTheme } from '../types/Commons/theme.type'

import { defineNuxtPlugin, useCookie, useHead, useRuntimeConfig } from '#app'
import type { NuxtApp } from '#app'

/*********************************************************
 * resolveServerTheme
 *
 * @description
 * Cookie, then configured default. The color-scheme hint only concerns the
 * mode.
 *
 * @description
 * ⛔ The cookie is untrusted input: only an installed theme name passes
 * (#1120).
 ********************************************************/
function resolveServerTheme (cookieValue: string | null | undefined, config: IOrigamNuxtRuntimeConfig): TTheme {
    const brand = knownBrand(cookieValue, config.themes)
    if (brand && brand !== ORIGAM_THEME_AUTO) {
        return brand
    }

    if (config.defaultTheme && config.defaultTheme !== ORIGAM_THEME_AUTO) {
        return config.defaultTheme
    }

    return ORIGAM_THEME_AUTO
}

/*********************************************************
 * resolveServerMode
 *
 * @description
 * Resolve the color mode SSR-side when it is PINNED (cookie, or a configured
 * `defaultMode` of `light` / `dark`). Callers check `isModePinned` first.
 * @description
 * When nothing is pinned the server does NOT guess: it omits `data-mode` and
 * emits both modes, the dark one under `@media (prefers-color-scheme: dark)`
 * (#1103). The `Sec-CH-Prefers-Color-Scheme` client hint is deliberately NOT
 * read any more: no `Accept-CH` is ever emitted, so browsers never send it.
 ********************************************************/
function resolveServerMode (cookieValue: string | null | undefined, config: IOrigamNuxtRuntimeConfig): Exclude<TMode, 'auto'> {
    if (cookieValue === ORIGAM_MODE_LIGHT || cookieValue === ORIGAM_MODE_DARK) {
        return cookieValue
    }

    return config.defaultMode === ORIGAM_MODE_DARK ? ORIGAM_MODE_DARK : ORIGAM_MODE_LIGHT
}

export default defineNuxtPlugin({
    name: 'origam:server',
    enforce: 'pre',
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

        const resolvedTheme = resolveServerTheme(themeCookie.value, config)
        const modePinned = isModePinned(modeCookie.value, config.defaultMode)
        const resolvedMode = resolveServerMode(modeCookie.value, config)

        /*********************************************************
         * Attributes
         *
         * @description
         * `data-mode` is written only when the mode is pinned; otherwise the
         * `@media` blocks below carry it (#1103). An `auto` brand writes no
         * `data-theme`.
         ********************************************************/
        const htmlAttrs: Record<string, string> = {}
        if (modePinned) {
            htmlAttrs[ORIGAM_MODE_ATTR] = resolvedMode
        }
        if (resolvedTheme !== ORIGAM_THEME_AUTO) {
            htmlAttrs[ORIGAM_THEME_ATTR] = resolvedTheme
        }

        const themes = config.themes ?? []

        /*********************************************************
         * Theme in the HTML
         *
         * @description
         * `applyTheme` does nothing on the server, so the active block is
         * written in the head, to paint the first frame without a flash. The
         * client plugin injects the other themes at mount.
         ********************************************************/
        /*********************************************************
         * Mode not pinned (#1103)
         *
         * @description
         * Every mode of the brand is kept and split by `@media`: agnostic blocks as-is,
         * then light, then dark so dark wins.
         * @description
         * The component props are seeded LIGHT; the client hydrates with the same.
         ********************************************************/
        const ssrThemeCss = renderThemeCss(themes, {
            theme: resolvedTheme,
            mode: modePinned ? resolvedMode : 'auto'
        })

        useHead({
            htmlAttrs,
            style: ssrThemeCss
                ? [{ id: 'origam-theme-ssr', key: 'origam-theme-ssr', innerHTML: ssrThemeCss }]
                : []
        })

        const origam = createOrigam({ themes, ssr: true, ...nuxtLocaleOptions(config), ...nuxtIconsOptions(config) })

        /*********************************************************
         * Default props before the render
         *
         * @description
         * Seeded first, so the markup already reflects the theme at hydration.
         ********************************************************/
        origam._defaultsRef.value = origam._activeDefaultsFor(
            resolvedTheme === ORIGAM_THEME_AUTO ? '' : resolvedTheme,
            resolvedMode
        )

        nuxtApp.vueApp.use(origam)

        /*********************************************************
         * useStyle() rules in the head (#1092)
         *
         * @description
         * The rules of every component, registered during the render (see
         * `ssr-styles.util.ts`). `app:rendered` fires after `renderToString`
         * and BEFORE the head is serialised, so the rules collected by the
         * whole render are pushed into it here. Same `id` as the tag the client
         * looks up at mount, so it is reused, not doubled.
         ********************************************************/
        nuxtApp.hook('app:rendered', ({ ssrContext }) => {
            const css = getSsrSharedCss(nuxtApp.vueApp)

            if (css && ssrContext) {
                ssrContext.head.push({
                    style: [{ id: SHARED_STYLE_TAG_ID, key: SHARED_STYLE_TAG_ID, innerHTML: css }]
                })
            }
        })

        return {
            provide: {
                origam: {
                    theme: resolvedTheme,
                    mode: modePinned ? resolvedMode : 'auto'
                }
            }
        }
    }
})
