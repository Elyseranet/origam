import {
    computed,
    type ComputedRef,
    isRef,
    type MaybeRefOrGetter,
    toValue
} from 'vue'

import {
    NUMBER_FORMAT_DEFAULT_CURRENCY,
    NUMBER_FORMAT_FALLBACK_LOCALE,
    NUMBER_FORMAT_LRU_CAPACITY
} from '../../consts/NumberFormat/number-format.const'

import type { IUseNumberFormatOptions } from '../../interfaces/NumberFormat/number-format.interface'

/*********************************************************
 * intlCache
 *
 * @description
 * Creating an `Intl.NumberFormat` is the expensive part, so instances are
 * reused, keyed on their serialised options.
 *
 * @description
 * A `Map` keeps the insertion order: the first key is evicted when the cache
 * is full, and a hit is inserted again at the end.
 ********************************************************/
const intlCache = new Map<string, Intl.NumberFormat>()

/*********************************************************
 * resolveLocale
 *
 * @description
 * Never throws: every branch ends on `NUMBER_FORMAT_FALLBACK_LOCALE`.
 ********************************************************/
function resolveLocale (locale: string | string[] | undefined): string | string[] {
    if (Array.isArray(locale) && locale.length > 0) return locale
    if (typeof locale === 'string' && locale.length > 0 && locale !== 'auto') return locale

    /*********************************************************
     * Server side
     *
     * @description
     * `document` and `navigator` do not exist there.
     ********************************************************/
    if (typeof document !== 'undefined') {
        const htmlLang = document.documentElement?.lang
        if (htmlLang) return htmlLang
    }

    if (typeof navigator !== 'undefined' && typeof navigator.language === 'string' && navigator.language.length > 0) {
        return navigator.language
    }

    return NUMBER_FORMAT_FALLBACK_LOCALE
}

/*********************************************************
 * resolveUseGrouping
 *
 * @description
 * Accepts the boolean form and the string variants, passed on as they are.
 ********************************************************/
function resolveUseGrouping (
    value: boolean | 'always' | 'auto' | 'min2' | undefined
): boolean | string | undefined {
    if (value === undefined) return undefined
    if (typeof value === 'boolean') return value
    return value
}

/*********************************************************
 * resolveStyleAndNotation
 *
 * @description
 * Translates `format` into the `style` and `notation` of `Intl`. An explicit
 * `notation` option wins later, at the merge.
 ********************************************************/
function resolveStyleAndNotation (
    format: IUseNumberFormatOptions['format']
): Partial<Intl.NumberFormatOptions> {
    switch (format) {
        case 'currency':
            return { style: 'currency' }
        case 'percent':
            return { style: 'percent' }
        case 'unit':
            return { style: 'unit' }
        case 'compact':
            return { style: 'decimal', notation: 'compact' }
        case 'scientific':
            return { style: 'decimal', notation: 'scientific' }
        case 'engineering':
            return { style: 'decimal', notation: 'engineering' }
        case 'decimal':
        case undefined:
        default:
            return { style: 'decimal' }
    }
}

/*********************************************************
 * buildIntlOptions
 *
 * @description
 * ⛔ `currency` and `unit` are set only when the format needs them, and
 * `Intl.NumberFormat` throws when one it needs is missing.
 ********************************************************/
function buildIntlOptions (options: IUseNumberFormatOptions): Intl.NumberFormatOptions {
    const intl: Intl.NumberFormatOptions = {}
    const base = resolveStyleAndNotation(options.format)
    Object.assign(intl, base)

    /*********************************************************
     * Explicit notation
     *
     * @description
     * Wins over the one derived from the format.
     ********************************************************/
    if (options.notation !== undefined) {
        intl.notation = options.notation
    }

    if (intl.style === 'currency') applyCurrency(intl, options)
    if (intl.style === 'unit') applyUnit(intl, options)

    if (intl.notation === 'compact' && options.compactDisplay !== undefined) {
        intl.compactDisplay = options.compactDisplay
    }

    applyDigits(intl, options)

    const grouping = resolveUseGrouping(options.useGrouping)
    if (grouping !== undefined) {
        /*********************************************************
         * Cast
         *
         * @description
         * Some TypeScript libs still type `useGrouping` as a boolean, while
         * engines accept the strings.
         ********************************************************/
        intl.useGrouping = grouping as Intl.NumberFormatOptions['useGrouping']
    }

    if (options.signDisplay !== undefined) {
        /*********************************************************
         * Cast
         *
         * @description
         * Cast: TNumberFormatSignDisplay uses 'except-zero' and 'negative'
         * which are not yet present in TS lib's
         * NumberFormatOptionsSignDisplayRegistry ('exceptZero' differs in
         * casing, 'negative' is missing). The runtime Intl engine accepts
         * these values; the cast bridges the gap.
         ********************************************************/
        intl.signDisplay = options.signDisplay as Intl.NumberFormatOptions['signDisplay']
    }

    return intl
}

function applyCurrency (intl: Intl.NumberFormatOptions, options: IUseNumberFormatOptions): void {
    intl.currency = options.currency || NUMBER_FORMAT_DEFAULT_CURRENCY
    if (options.currencyDisplay !== undefined) {
        intl.currencyDisplay = options.currencyDisplay
    }
}

function applyUnit (intl: Intl.NumberFormatOptions, options: IUseNumberFormatOptions): void {
    if (options.unit) {
        intl.unit = options.unit
        if (options.unitDisplay !== undefined) {
            intl.unitDisplay = options.unitDisplay
        }
        return
    }

    /*********************************************************
     * Missing unit
     *
     * @description
     * `Intl` would throw, so the format falls back to decimal with a warning.
     ********************************************************/
    if (typeof console !== 'undefined') {
        console.warn('[origam] useNumberFormat: format="unit" requires a `unit` option (e.g. "kilometer-per-hour"). Falling back to decimal.')
    }
    intl.style = 'decimal'
}

function applyDigits (intl: Intl.NumberFormatOptions, options: IUseNumberFormatOptions): void {
    if (options.minimumFractionDigits !== undefined) intl.minimumFractionDigits = options.minimumFractionDigits
    if (options.maximumFractionDigits !== undefined) intl.maximumFractionDigits = options.maximumFractionDigits
    if (options.minimumSignificantDigits !== undefined) intl.minimumSignificantDigits = options.minimumSignificantDigits
    if (options.maximumSignificantDigits !== undefined) intl.maximumSignificantDigits = options.maximumSignificantDigits
}

/*********************************************************
 * getIntl
 *
 * @description
 * Looks up the instance of a locale and its options, or creates it.
 ********************************************************/
function getIntl (locale: string | string[], options: Intl.NumberFormatOptions): Intl.NumberFormat {
    const cacheKey = JSON.stringify({ l: locale, o: options })

    const hit = intlCache.get(cacheKey)
    if (hit !== undefined) {
        intlCache.delete(cacheKey)
        intlCache.set(cacheKey, hit)
        return hit
    }

    const fresh = new Intl.NumberFormat(locale, options)
    intlCache.set(cacheKey, fresh)

    if (intlCache.size > NUMBER_FORMAT_LRU_CAPACITY) {
        const oldest = intlCache.keys().next().value
        if (oldest !== undefined) {
            intlCache.delete(oldest)
        }
    }

    return fresh
}

/*********************************************************
 * coerceValue
 *
 * @description
 * Turns the value into a number. Empty or invalid input gives 0, so that "NaN"
 * is never shown to the user.
 ********************************************************/
function coerceValue (value: number | string): number {
    if (typeof value === 'number') return value
    if (typeof value === 'string' && value.length > 0) {
        const parsed = Number(value)
        return Number.isFinite(parsed) ? parsed : 0
    }
    return 0
}

/**
 * Test helper — clears the module-level LRU. Exposed for the unit-test
 * suite (cache-hit assertion) and not advertised in the public docs.
 */
export function __clearNumberFormatCache (): void {
    intlCache.clear()
}

/**
 * Headless number-formatting composable. Wraps `Intl.NumberFormat` with
 * an LRU cache, reactive locale resolution, and convenience format
 * dialects (`currency` / `percent` / `unit` / `compact` / `scientific`
 * / `engineering`).
 *
 * The composable accepts options as a plain object OR as ref-like
 * sources (refs / getters), so the same primitive backs both the
 * `<OrigamNumberFormat>` SFC and ad-hoc callers (e.g. a Pinia store
 * that formats numbers for a non-Vue consumer).
 *
 * @example
 * ```ts
 * const { format, formatToParts } = useNumberFormat({
 *     locale: 'fr-FR',
 *     format: 'currency',
 *     currency: 'EUR'
 * })
 * format(1234.5) // → "1 234,50 €"
 * ```
 *
 * @example Currency formatting (French euros)
 * ```vue
 * <script setup lang="ts">
 * import { useNumberFormat } from 'origam/composables'
 *
 * const { format } = useNumberFormat({
 *   locale: 'fr-FR',
 *   format: 'currency',
 *   currency: 'EUR'
 * })
 * </script>
 *
 * <template>
 *   <span>{{ format(1234.5) }}</span>
 *   <!-- → "1 234,50 €" -->
 * </template>
 * ```
 *
 * @example Reactive compact notation
 * ```vue
 * <script setup lang="ts">
 * import { ref } from 'vue'
 * import { useNumberFormat } from 'origam/composables'
 *
 * const locale = ref('en-US')
 * const { format } = useNumberFormat(() => ({
 *   locale: locale.value,
 *   format: 'compact'
 * }))
 * </script>
 *
 * <template>
 *   <select v-model="locale">
 *     <option value="en-US">en-US</option>
 *     <option value="de-DE">de-DE</option>
 *   </select>
 *   <span>{{ format(1_500_000) }}</span>
 * </template>
 * ```
 */
export function useNumberFormat (
    options: MaybeRefOrGetter<IUseNumberFormatOptions> = {}
) {
    /*********************************************************
     * normalisedOptions
     *
     * @description
     * Refs and getters are read again, plain objects pass through. The
     * instance is only looked up again when something changed.
     ********************************************************/
    const normalisedOptions: ComputedRef<IUseNumberFormatOptions> = computed(() => {
        if (isRef(options) || typeof options === 'function') {
            return toValue(options) ?? {}
        }
        return options
    })

    const intl: ComputedRef<Intl.NumberFormat> = computed(() => {
        const opts = normalisedOptions.value
        const locale = resolveLocale(opts.locale)
        const intlOptions = buildIntlOptions(opts)
        return getIntl(locale, intlOptions)
    })

    const format = (value: number | string): string => {
        const numeric = coerceValue(value)
        return intl.value.format(numeric)
    }

    const formatToParts = (value: number | string): Intl.NumberFormatPart[] => {
        const numeric = coerceValue(value)
        return intl.value.formatToParts(numeric)
    }

    return {
        intl,
        format,
        formatToParts
    }
}
