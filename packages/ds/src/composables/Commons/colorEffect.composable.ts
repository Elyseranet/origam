import type { ComputedRef, Ref } from 'vue'
import { computed, ref } from 'vue'
import type { IBgColorProps, IColorProps } from '../../interfaces/Commons/color.interface'
import type { TBgFgRole } from '../../types/Commons/color.type'
import { resolveColorClasses, resolveColorStyles } from '../../utils/Commons/color-effect.util'

/*********************************************************
 * useColorEffect
 *
 * @description
 * Hover/active/disabled-aware bg+fg colour resolver — refactored for
 * design-tokens / intent support (Lot 1).
 * Deliberately independent from `useColor`: the role/state derivation
 * (default / hover / active slots) is a different algorithm from the
 * legacy static resolver, not a variant of it — kept in its own file
 * rather than forced to share a base.
 *
 * Returns `{ colorClasses, colorStyles, color, bgColor }`. `color` and
 * `bgColor` are pass-through computeds over the raw props, not resolved
 * declarations. The two real callers are `OrigamAudio` and `OrigamVideo`.
 *
 * `colorClasses` is EMPTY as soon as `isHover` / `isActive` / `isDisabled`
 * is true: utility classes are static, and the resolved token is no longer
 * the resting one `.origam--bg-{intent}` names.
 *
 * `colorStyles` is an array of CSS declarations like
 * `'background-color: …'`, either pointing to a token
 * (`var(--origam-color__action--primary---bg)`) when `props.color` is
 * an intent, or to a raw value when it's a hex/rgb (legacy).
 *
 * State resolution: `isHover.value` / `isActive.value` bump an intent
 * `bgColor` to its `bgHover` / `bgActive` token rung (color-mix
 * fallback when the token is missing). The flat `hoverColor` /
 * `activeColor` / `hoverBgColor` / `activeBgColor` per-state override
 * props were removed (folded into the `hover` / `active` object props
 * on components that support them — see `color.interface.ts`); neither
 * real caller of this composable (`OrigamAudio`, `OrigamVideo`) ever
 * declared them, so the foreground/background scalars are now just
 * `props.color` / `props.bgColor` — only the darken-derivation role
 * (`bgRole`) still reacts to `isHover` / `isActive`.
 ********************************************************/
export function useColorEffect (
    props: IColorProps & IBgColorProps,
    isHover: Ref<boolean> | ComputedRef<boolean> = ref(false),
    isActive: Ref<boolean> | ComputedRef<boolean> = ref(false),
    isDisabled: Ref<boolean> | ComputedRef<boolean> = ref(false)
) {
    const color = computed(() => props.color)
    const bgColor = computed(() => props.bgColor)

    /*********************************************************
     * colorClasses
     *
     * @description
     * Resting state only: in hover, active or disabled, the resolved token is
     * not the one the utility class names, so nothing is emitted and the
     * inline styles win.
     ********************************************************/
    const colorClasses = computed<string[]>(() => {
        if (isHover.value || isActive.value || isDisabled.value) return []

        return resolveColorClasses(color.value, bgColor.value)
    })

    const colorStyles = computed<string[]>(() => {
        if (isDisabled.value) {
            /*********************************************************
             * Disabled
             *
             * @description
             * Read only to keep the computed subscribed: disabled is an opacity
             * veil on the resting colour, never a token swap.
             ********************************************************/
        }

        /*********************************************************
         * Hover and active
         *
         * @description
         * They resolve to different roles (-20 % and -30 %), and hover wins.
         ********************************************************/
        let bgRole: TBgFgRole = 'default'
        if (isHover.value) bgRole = 'hover'
        else if (isActive.value) bgRole = 'active'

        return resolveColorStyles(color.value, bgColor.value, bgRole)
    })

    return {colorClasses, colorStyles, color, bgColor}
}
