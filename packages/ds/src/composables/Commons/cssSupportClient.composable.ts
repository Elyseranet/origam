import type { Ref } from 'vue'
import { onMounted, ref } from 'vue'
import { FEATURE_QUERIES } from '../../consts/Commons/css-support.const'
import type { IUseCssSupportClientOptions } from '../../interfaces/Commons/css-support.interface'
import type { TCssFeatureName } from '../../types/Commons/css-support.type'
import { rawSupports } from '../../utils/Commons/css-support.util'
import type { TAnyString } from '../../types/Commons/commons.type'

/*********************************************************
 * Why a second composable
 *
 * @description
 * With `useCssSupport()`, a component that renders a different DOM tree per
 * flag gets the JS branch from the server and the CSS branch on the client,
 * hence a hydration mismatch. Here the server and the first client render both
 * see `defaultValue`, and the real answer comes after mount.
 *
 * @description
 * For a style-only branch, `useCssSupport()` is enough.
 ********************************************************/

/*********************************************************
 * useCssSupportClient
 *
 * @description
 * Hydration-safe single-feature gate. Returns a `Ref<boolean>` that
 * starts at `defaultValue` and flips to the real support result on
 * `onMounted`. Use to gate **markup**, not styles — for style-only
 * branches prefer `useCssSupport().css.value.X` directly.
 *
 * @example
 *   const supportsContainer = useCssSupportClient('containerQueries')
 *   // template:
 *   //   <div v-if="supportsContainer">…CSS path…</div>
 *   //   <div v-else>…JS fallback path…</div>
 *
 * @param feature Feature name known to `useCssSupport`, or a raw
 * `CSS.supports` query.
 * @param options `defaultValue` is returned before mount; `false` by
 * default.
 ********************************************************/
export function useCssSupportClient (
    feature: TCssFeatureName | TAnyString,
    options: IUseCssSupportClientOptions = {}
): Ref<boolean> {
    const { defaultValue = false } = options
    const flag = ref(defaultValue)

    onMounted(() => {
        /*********************************************************
         * rawSupports
         *
         * @description
         * The flags of `useCssSupport` may not be initialised yet if this
         * caller is the first. `rawSupports` fills the shared cache in any
         * order.
         ********************************************************/
        const query = (FEATURE_QUERIES as Record<string, string>)[feature] ?? feature
        flag.value = rawSupports(query)
    })

    return flag
}
