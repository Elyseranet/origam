/*********************************************************
 * Shim of `#app`
 *
 * @description
 * Nuxt generates this module and the package does not depend on Nuxt, so
 * type-checking would fail without it. Only declares what the plugins use;
 * `tsconfig.json` maps `#app` to this file.
 ********************************************************/

import type { App, Ref } from 'vue'

declare module '#app' {
    interface NuxtApp {
        vueApp: App<Element>
        hook (name: 'app:rendered', callback: (ctx: { ssrContext?: { head: { push (input: Record<string, unknown>): unknown } } }) => void | Promise<void>): () => void
        hook (name: 'app:mounted', callback: () => void | Promise<void>): () => void
    }

    type NuxtPluginReturn<T extends Record<string, unknown>> =
        | void
        | { provide?: T }
        | Promise<void>
        | Promise<{ provide?: T }>

    interface ObjectPlugin<T extends Record<string, unknown> = Record<string, unknown>> {
        name?: string
        enforce?: 'pre' | 'default' | 'post'
        setup?: (nuxtApp: NuxtApp) => NuxtPluginReturn<T>
        parallel?: boolean
    }

    function defineNuxtPlugin<T extends Record<string, unknown>>(
        plugin:
            | ((nuxtApp: NuxtApp) => NuxtPluginReturn<T>)
            | ObjectPlugin<T>
    ): ObjectPlugin<T>

    interface CookieOptions<T = unknown> {
        maxAge?: number
        sameSite?: 'strict' | 'lax' | 'none' | boolean
        path?: string
        readonly?: boolean
        default?: () => T | Ref<T>
        watch?: boolean | 'shallow'
    }

    interface CookieRef<T> extends Ref<T> {}

    function useCookie<T = string | null | undefined>(
        name: string,
        opts?: CookieOptions<T> & { readonly?: false }
    ): CookieRef<T>

    function useCookie<T = string | null | undefined>(
        name: string,
        opts: CookieOptions<T> & { readonly: true }
    ): Readonly<CookieRef<T>>

    function useRuntimeConfig(): Record<string, unknown> & {
        public: Record<string, unknown>
    }

    function useHead(input: Record<string, unknown>): void
}
