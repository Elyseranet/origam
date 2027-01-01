import type { ComputedRef, Ref } from "vue"

export interface ILocaleMessages {
    [key: string]: ILocaleMessages | string
}

export interface ILocaleInstance {
    name: string
    messages: ComputedRef<ILocaleMessages>
    current: Ref<string>
    fallback: Ref<string>
    t: (key: string, ...params: unknown[]) => string
    n: (value: number) => string
    provide: (props: ILocaleProps) => ILocaleInstance
}

export interface ILocaleOptions {
    locale?: string
    fallbackLocale?: string
    messages?: Record<string, unknown>
}

/*********************************************************
 * IVueI18nGlobalLike
 *
 * @description
 * Shape of the `vue-i18n` global instance that the DS uses, declared locally because
 * `vue-i18n` is an optional peer dependency.
 *
 * @remarks
 * Even an `import type` would fail the type check of a project without
 * `vue-i18n` when `skipLibCheck` is false. A real instance satisfies these
 * shapes structurally.
 ********************************************************/
export interface IVueI18nGlobalLike {
    /*********************************************************
     * locale
     *
     * @description
     * Current locale.
     ********************************************************/
    locale: Ref<string>
    // `fallbackLocale` et `messages` sont des unions larges cote vue-i18n
    // (FallbackLocale, LocaleMessages<…>). On les prend en `unknown` : le DS
    // les re-type par assertion au point d'usage, comme il le faisait deja.
    /*********************************************************
     * fallbackLocale
     *
     * @description
     * Locale used when a key is missing.
     ********************************************************/
    fallbackLocale: unknown
    /*********************************************************
     * messages
     *
     * @description
     * Translation messages by locale.
     ********************************************************/
    messages: unknown
    /*********************************************************
     * t
     *
     * @description
     * Translates a key.
     ********************************************************/
    t: (key: string, ...args: unknown[]) => string
    /*********************************************************
     * n
     *
     * @description
     * Formats a number.
     ********************************************************/
    n: (value: number, ...args: unknown[]) => string
}

/*********************************************************
 * IVueI18nLike
 *
 * @description
 * A `vue-i18n` instance, as far as the DS is concerned.
 ********************************************************/
export interface IVueI18nLike {
    /*********************************************************
     * global
     *
     * @description
     * Global composer of the instance.
     ********************************************************/
    global: IVueI18nGlobalLike
}

export type TUseI18nLike = (options: Record<string, unknown>) => {
    locale: Ref<string>
    t: (key: string, ...args: unknown[]) => string
    n: (value: number, ...args: unknown[]) => string
}

export interface ILocaleI18n {
    i18n: IVueI18nLike
    useI18n: TUseI18nLike
}

export interface ILocaleProps {
    messages?: ILocaleMessages
    locale?: string
    fallback?: string
    adapter?: ILocaleInstance
}

export interface IRtlOptions {
    rtl?: Record<string, boolean>
}

export interface IRtlInstance {
    isRtl: Ref<boolean>
    rtl: Ref<Record<string, boolean>>
}

export interface IRtlProps {
    rtl?: boolean
}
