import { computed, readonly, ref, type ComputedRef, type Ref } from 'vue'

import { FEATURE_QUERIES } from '../../consts/Commons/css-support.const'

import type { IUseCssSupport } from '../../interfaces/Commons/css-support.interface'
import type { TCssFeatureName, TCssSupportMap } from '../../types/Commons/css-support.type'
import { rawSupports, resetSupportsCache } from '../../utils/Commons/css-support.util'

/*********************************************************
 * CSS first, JS only when needed
 *
 * @description
 * Components prefer a pure CSS solution and fall back to JS only when the
 * browser lacks the feature. They always ask `useCssSupport()`, never
 * `CSS.supports()`: the list of features stays in one place and the answers
 * are cached.
 *
 * @description
 *   if (css.value.containerQueries) { … }     named flag
 *   if (supports('display: subgrid')) { … }   free-form query
 *
 * @description
 * ⛔ During SSR every flag is `false`, then they flip on the client. Markup
 * that depends on a flag must use `useCssSupportClient`, `<ClientOnly>` or
 * `onMounted`, otherwise hydration mismatches.
 ********************************************************/

let _initialized = false

/*********************************************************
 * FEATURE_QUERIES
 *
 * @description
 * La matrice vit dans `src/consts/Commons/css-support.const.ts`, aux côtés
 * du type et de l'interface du même sous-système — tous dans `Commons/`,
 * puisqu'aucun composant ne s'appelle `OrigamCssSupport`.
 * @description
 * C'est délibérément un littéral `as const satisfies` : c'est ce qui garde
 * la dérivation de `TCssFeatureName` étroite plutôt que `string`.
 ********************************************************/

export type { TCssFeatureName, TCssSupportMap } from '../../types/Commons/css-support.type'
export type { IUseCssSupport, IUseCssSupportClientOptions } from '../../interfaces/Commons/css-support.interface'

/*********************************************************
 * _flags
 *
 * @description
 * All `false` during SSR, filled by the first `useCssSupport()` call in the
 * browser.
 ********************************************************/
const _flags = ref<TCssSupportMap>(emptyMap())

function emptyMap (): TCssSupportMap {
    const out = {} as Record<TCssFeatureName, boolean>
    for (const k of Object.keys(FEATURE_QUERIES) as TCssFeatureName[]) {
        out[k] = false
    }
    return Object.freeze(out)
}

function detectAll (): TCssSupportMap {
    const out = {} as Record<TCssFeatureName, boolean>
    for (const k of Object.keys(FEATURE_QUERIES) as TCssFeatureName[]) {
        out[k] = rawSupports(FEATURE_QUERIES[k])
    }
    return Object.freeze(out)
}

function ensureInitialized () {
    if (_initialized) return
    if (typeof window === 'undefined') return
    _flags.value = detectAll()
    _initialized = true
}

/*********************************************************
 * useCssSupport
 *
 * @description
 * Single feature-detection layer for the whole CSS-first / JS-fallback
 * matrix (see `FEATURE_QUERIES`). Returns a reactive frozen flag map
 * plus free-form `supports` / `supportsAny` / `supportsAll` helpers.
 * `useCssSupportClient` (own file) is the hydration-safe sibling for
 * markup-driving flags — both share the cached `rawSupports` primitive.
 ********************************************************/
export function useCssSupport (): IUseCssSupport {
    ensureInitialized()

    function supports (query: string): boolean {
        return rawSupports(query)
    }

    function supportsAny (...queries: string[]): boolean {
        for (const q of queries) {
            if (rawSupports(q)) return true
        }
        return false
    }

    function supportsAll (...queries: string[]): boolean {
        for (const q of queries) {
            if (!rawSupports(q)) return false
        }
        return true
    }

    function has (feature: TCssFeatureName): ComputedRef<boolean> {
        return computed(() => _flags.value[feature])
    }

    return {
        css: readonly(_flags) as Readonly<Ref<TCssSupportMap>>,
        supports,
        supportsAny,
        supportsAll,
        has
    }
}

/*********************************************************
 * _resetCssSupportCache
 *
 * @description
 * Aide de test : vide le cache partage de `rawSupports`, remet
 * `_initialized` a `false` et `_flags` a la carte tout-`false`, pour que le
 * prochain `useCssSupport()` re-detecte au lieu de lire l'etat fige d'un
 * spec precedent. Hors API publique — les consommateurs ne doivent pas en
 * dependre.
 ********************************************************/
export function _resetCssSupportCache () {
    resetSupportsCache()
    _initialized = false
    _flags.value = emptyMap()
}
