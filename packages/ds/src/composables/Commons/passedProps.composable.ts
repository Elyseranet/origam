import type { ComponentInternalInstance } from 'vue'

import { camelize } from '../../utils/Commons/commons.util'
import { getCurrentInstance } from '../../utils/Commons/getCurrentInstance.util'

/*********************************************************
 * THEME_RESOLVED_KEYS
 *
 * @description
 * Per instance: for each prop key the theme resolver has patched, a
 * predicate that is true while the value comes from a theme / provider
 * default (ADR-005 ranks 2 and 3). Filled by `patchThemedPropSlot`, read
 * by `usePassedProps` so a group's themed value is forwarded to its
 * children exactly like one written in the template (#1660). A prop
 * written at the call site is never reported here — it wins anyway.
 ********************************************************/
export const THEME_RESOLVED_KEYS = new WeakMap<ComponentInternalInstance, Map<string, () => boolean>>()

/*********************************************************
 * usePassedProps
 *
 * @description
 * Was-prop-passed factory — component-side primitive: for the CURRENT
 * component instance, returns a predicate telling whether a given prop
 * key was explicitly written by the parent template (`vnode.props`) —
 * as opposed to resolved from a default (`withDefaults()`, or Vue's
 * own boolean-prop coercion).
 * @description
 * This matters beyond `useDefaults()` itself: any component that
 * FORWARDS its own props down to descendants as
 * `<OrigamDefaultsProvider>` entries (e.g. `OrigamAvatarGroup` →
 * `origam-avatar`, `OrigamBtnGroup` → `origam-btn`) must use this —
 * not a plain `!== undefined` check — to decide whether to forward a
 * value. Reason: Vue resolves an UNSET prop whose declared type
 * *includes* `boolean` (e.g. `border?: boolean | string`, `rounded?:
 * boolean | TRounded`) to the concrete value `false`, never to
 * `undefined`. A naive `omitUndefined()` over the forwarded map
 * therefore still ships an explicit `false` for `border`/`rounded`
 * even when the consumer never set them, which then wins the
 * `mergeDeep` against an ancestor/theme default (e.g. `origam-avatar:
 * { border: true }`) — see #263.
 * @description
 * MUST be re-read on every resolution (not captured once), for the
 * same reason `useDefaults()` re-reads it: a parent binding through a
 * dynamic `v-bind` whose object starts empty
 * (`childRef?.filterProps(...)` before mount) only fills `vnode.props`
 * on a later render.
 * @description
 * Kept in its own file since `useDefaults` is its consumer, not the
 * other way round — moving it alongside `useDefaults` would make the
 * dependency direction backwards to read.
 *
 * @param _props Props of the current component, used to type the
 * keys.
 * @param instanceLabel Name used in the error thrown outside a
 * component setup.
 ********************************************************/
export function usePassedProps<T extends object> (
    _props: T,
    instanceLabel = 'usePassedProps'
): (key: Extract<keyof T, string> | string) => boolean {
    const vm = getCurrentInstance(instanceLabel)

    return (key) => {
        const vnodeProps = vm.vnode.props ?? {}
        for (const k in vnodeProps) {
            /*********************************************************
             * A key bound to undefined is not passed
             *
             * @description
             * ⛔ Vue keeps a dynamically bound key whose value is `undefined`.
             * Counting it as passed would make `:bg-color="state.bgColor"`
             * silently skip the theme default while the value is empty.
             * `withDefaults()` follows the same rule.
             *
             * @description
             * Distinct from the `?? {}` guard above, which covers a key absent
             * from `vnode.props`.
             ********************************************************/
            if (k === key || camelize(k) === key) {
                if (vnodeProps[k] !== undefined) return true
                break
            }
        }
        /*********************************************************
         * #1660 — a value resolved by the theme / provider counts as passed.
         ********************************************************/
        return THEME_RESOLVED_KEYS.get(vm)?.get(key as string)?.() ?? false
    }
}
