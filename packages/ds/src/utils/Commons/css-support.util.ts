/*********************************************************
 * css-support.util
 *
 * @description
 * Low-level, cached `CSS.supports()` wrapper shared by `useCssSupport`
 * and `useCssSupportClient` (packages/ds/src/composables/Commons/).
 * @description
 * Extracted here rather than duplicated in each composable file: both
 * hooks need the exact same SSR-safe, cached "does the browser support
 * this query" primitive, and the module-level cache must stay a single
 * instance so every component (and both hooks) sees the same answers.
 ********************************************************/

// Module-level cache so every component sees the same answers.
const _cache = new Map<string, boolean>()

/*********************************************************
 * rawSupports
 *
 * @description
 * Cached `CSS.supports()` that returns `false` during server
 * rendering or when unsupported.
 *
 * @param query Query accepted by `CSS.supports`.
 * @returns Whether the browser supports it.
 *
 * @remarks
 * Does not split or rewrite the query (`selector(...)`, boolean
 * expressions): the caller phrases it.
 ********************************************************/
export function rawSupports (query: string): boolean {
    if (typeof window === 'undefined' || typeof CSS === 'undefined' || !CSS.supports) {
        return false
    }
    if (_cache.has(query)) return _cache.get(query)!
    let result = false
    try {
        // CSS.supports accepts two signatures: (property, value) or (query).
        // We always use the single-string form for consistency.
        result = CSS.supports(query)
    } catch {
        result = false
    }
    _cache.set(query, result)
    return result
}

/*********************************************************
 * resetSupportsCache
 *
 * @description
 * Clears the `CSS.supports` result cache; meant for tests.
 *
 * @internal
 *
 * @returns Nothing.
 ********************************************************/
export function resetSupportsCache () {
    _cache.clear()
}
